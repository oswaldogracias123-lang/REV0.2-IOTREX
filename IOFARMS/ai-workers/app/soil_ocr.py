"""Phase 7 — Soil Report OCR & Unit-Preserving Lab Parameter Parser.

Never fabricates soil values. Preserves original units from the lab report and
always returns `verification_required: True` so the farmer must confirm every
extracted parameter before it enters the Digital Farm Twin.
"""

from __future__ import annotations

import io
import re
from typing import Any

from pypdf import PdfReader

SOIL_PARAMETER_PATTERNS: list[dict[str, Any]] = [
    {
        "key": "ph",
        "label": "Soil pH",
        "default_unit": "pH",
        "regex": re.compile(r"\bpH\b[^0-9]{0,20}(\d+(?:\.\d+)?)", re.IGNORECASE),
    },
    {
        "key": "ec",
        "label": "Electrical Conductivity (EC)",
        "default_unit": "dS/m",
        "regex": re.compile(
            r"\b(?:EC|Electrical\s+Conductivity)\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(dS/m|mS/cm|µS/cm|uS/cm)?",
            re.IGNORECASE,
        ),
    },
    {
        "key": "organic_carbon",
        "label": "Organic Carbon (OC)",
        "default_unit": "%",
        "regex": re.compile(
            r"\b(?:Organic\s+Carbon|OC)\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(%|g/kg)?",
            re.IGNORECASE,
        ),
    },
    {
        "key": "nitrogen",
        "label": "Available Nitrogen (N)",
        "default_unit": "kg/ha",
        "regex": re.compile(
            r"\b(?:Available\s+)?Nitrogen\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(kg/ha|ppm|mg/kg)?",
            re.IGNORECASE,
        ),
    },
    {
        "key": "phosphorus",
        "label": "Available Phosphorus (P)",
        "default_unit": "kg/ha",
        "regex": re.compile(
            r"\b(?:Available\s+)?Phosphorus\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(kg/ha|ppm|mg/kg)?",
            re.IGNORECASE,
        ),
    },
    {
        "key": "potassium",
        "label": "Available Potassium (K)",
        "default_unit": "kg/ha",
        "regex": re.compile(
            r"\b(?:Available\s+)?Potassium\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(kg/ha|ppm|mg/kg)?",
            re.IGNORECASE,
        ),
    },
    {
        "key": "sulphur",
        "label": "Available Sulphur (S)",
        "default_unit": "ppm",
        "regex": re.compile(
            r"\b(?:Available\s+)?Sulphur|Sulfur\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(ppm|mg/kg|kg/ha)?",
            re.IGNORECASE,
        ),
    },
    {
        "key": "zinc",
        "label": "Zinc (Zn)",
        "default_unit": "ppm",
        "regex": re.compile(r"\bZinc\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(ppm|mg/kg)?", re.IGNORECASE),
    },
    {
        "key": "iron",
        "label": "Iron (Fe)",
        "default_unit": "ppm",
        "regex": re.compile(r"\bIron\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(ppm|mg/kg)?", re.IGNORECASE),
    },
    {
        "key": "manganese",
        "label": "Manganese (Mn)",
        "default_unit": "ppm",
        "regex": re.compile(r"\bManganese\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(ppm|mg/kg)?", re.IGNORECASE),
    },
    {
        "key": "copper",
        "label": "Copper (Cu)",
        "default_unit": "ppm",
        "regex": re.compile(r"\bCopper\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(ppm|mg/kg)?", re.IGNORECASE),
    },
    {
        "key": "boron",
        "label": "Boron (B)",
        "default_unit": "ppm",
        "regex": re.compile(r"\bBoron\b[^0-9]{0,25}(\d+(?:\.\d+)?)\s*(ppm|mg/kg)?", re.IGNORECASE),
    },
]


def parse_soil_text(raw_text: str) -> dict[str, Any]:
    """Parse soil lab parameters from extracted text while preserving original units."""
    extracted: list[dict[str, Any]] = []
    for spec in SOIL_PARAMETER_PATTERNS:
        match = spec["regex"].search(raw_text)
        if not match:
            continue
        val_str = match.group(1)
        unit = (
            match.group(2)
            if match.lastindex and match.lastindex >= 2 and match.group(2)
            else spec["default_unit"]
        )
        try:
            numeric_val = float(val_str)
        except ValueError:
            continue
        extracted.append(
            {
                "parameter_key": spec["key"],
                "label": spec["label"],
                "value": numeric_val,
                "original_unit": unit,
                "confidence": 0.90 if (match.lastindex and match.lastindex >= 2 and match.group(2)) else 0.72,
                "farmer_verified": False,
            }
        )

    return {
        "parameters": extracted,
        "extracted_count": len(extracted),
        "verification_required": True,
        "uncertainty_code": None if extracted else "OCR_LOW_CONFIDENCE",
    }


def extract_soil_report_from_bytes(file_bytes: bytes, filename: str) -> dict[str, Any]:
    """Extract text from PDF or report image and parse soil parameters."""
    lower = filename.lower()
    if lower.endswith(".pdf"):
        reader = PdfReader(io.BytesIO(file_bytes))
        pages_text = [page.extract_text() or "" for page in reader.pages]
        raw_text = "\n".join(pages_text).strip()
        if not raw_text:
            return {
                "ocr_engine": "pypdf_text",
                "classification": "REAL",
                "parameters": [],
                "extracted_count": 0,
                "verification_required": True,
                "uncertainty_code": "OCR_LOW_CONFIDENCE",
                "note": "Scanned PDF has no embedded text layer; install PaddleOCR worker or enter values manually.",
            }
        parsed = parse_soil_text(raw_text)
        return {
            "ocr_engine": "pypdf_text",
            "classification": "REAL",
            "raw_char_count": len(raw_text),
            **parsed,
        }

    # Image upload: check if PaddleOCR is installed, otherwise be honest
    try:
        from paddleocr import PaddleOCR  # type: ignore

        ocr = PaddleOCR(use_angle_cls=True, lang="en", show_log=False)
        result = ocr.ocr(file_bytes, cls=True)
        lines = [line[1][0] for page in (result or []) for line in (page or [])]
        parsed = parse_soil_text("\n".join(lines))
        return {
            "ocr_engine": "paddleocr",
            "classification": "REAL",
            **parsed,
        }
    except ImportError:
        return {
            "ocr_engine": "paddleocr_not_installed",
            "classification": "UNAVAILABLE",
            "parameters": [],
            "extracted_count": 0,
            "verification_required": True,
            "uncertainty_code": "OCR_LOW_CONFIDENCE",
            "note": "Image OCR requires PaddleOCR runtime; upload a digital lab PDF or enter parameters manually for verification.",
        }
