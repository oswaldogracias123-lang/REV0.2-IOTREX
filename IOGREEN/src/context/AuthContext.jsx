import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const SESSION_KEY = 'iogreen_sb_session';

const mapSupabaseUser = (sbUser) => {
    if (!sbUser) return null;
    const meta = sbUser.user_metadata || {};
    return {
        id: sbUser.id,
        email: sbUser.email || '',
        fullName: meta.full_name || sbUser.email?.split('@')[0] || 'User',
        phone: meta.phone || sbUser.phone || '',
        role: sbUser.role || 'authenticated',
    };
};

const readStoredSession = () => {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

const saveStoredSession = (session) => {
    if (!session) {
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem('iotrex_token');
        localStorage.removeItem('iotrex_user');
        return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    if (session.access_token) {
        localStorage.setItem('iotrex_token', session.access_token);
    }
    if (session.user) {
        localStorage.setItem('iotrex_user', JSON.stringify(mapSupabaseUser(session.user)));
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

    useEffect(() => {
        let cancelled = false;

        const restoreSession = async () => {
            if (!supabaseConfigured) {
                if (!cancelled) setLoading(false);
                return;
            }

            const stored = readStoredSession();
            if (!stored?.access_token) {
                if (!cancelled) setLoading(false);
                return;
            }

            try {
                const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        Authorization: `Bearer ${stored.access_token}`,
                    },
                });

                if (res.ok) {
                    const sbUser = await res.json();
                    if (!cancelled) {
                        setUser(mapSupabaseUser(sbUser));
                    }
                } else if (stored.refresh_token) {
                    const refreshRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
                        method: 'POST',
                        headers: {
                            apikey: SUPABASE_ANON_KEY,
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ refresh_token: stored.refresh_token }),
                    });
                    if (refreshRes.ok) {
                        const refreshed = await refreshRes.json();
                        saveStoredSession(refreshed);
                        if (!cancelled) {
                            setUser(mapSupabaseUser(refreshed.user));
                        }
                    } else {
                        saveStoredSession(null);
                    }
                } else {
                    saveStoredSession(null);
                }
            } catch {
                // Keep existing user null if verification fails offline without valid session
                saveStoredSession(null);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        restoreSession();
        return () => {
            cancelled = true;
        };
    }, [supabaseConfigured]);

    const login = async (email, password) => {
        if (!supabaseConfigured) {
            throw new Error('Authentication service is not configured. Missing Supabase credentials.');
        }

        const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
            method: 'POST',
            headers: {
                apikey: SUPABASE_ANON_KEY,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email.trim(), password }),
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error_description || data.msg || data.message || 'Invalid email or password.');
        }

        saveStoredSession(data);
        const mapped = mapSupabaseUser(data.user);
        setUser(mapped);
        return mapped;
    };

    const register = async (email, password, fullName, phone = '') => {
        if (!supabaseConfigured) {
            throw new Error('Authentication service is not configured. Missing Supabase credentials.');
        }

        const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
            method: 'POST',
            headers: {
                apikey: SUPABASE_ANON_KEY,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email.trim(),
                password,
                data: {
                    full_name: fullName.trim(),
                    phone: phone.trim(),
                },
            }),
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error_description || data.msg || data.message || 'Registration failed.');
        }

        // If email confirmation is disabled in Supabase, access_token is returned immediately
        if (data.access_token && data.user) {
            saveStoredSession(data);
            const mapped = mapSupabaseUser(data.user);
            setUser(mapped);
            return { session: true, confirmationRequired: false, user: mapped };
        }

        // Email confirmation is enabled — user must confirm via inbox before signing in
        return {
            session: false,
            confirmationRequired: true,
            email: email.trim(),
        };
    };

    const updateProfile = async (updates) => {
        const stored = readStoredSession();
        if (!supabaseConfigured || !stored?.access_token) {
            throw new Error('You must be signed in to update your profile.');
        }

        const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
            method: 'PUT',
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: `Bearer ${stored.access_token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                data: {
                    full_name: updates.fullName,
                    phone: updates.phone,
                },
            }),
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error_description || data.msg || data.message || 'Failed to update profile.');
        }

        const mapped = mapSupabaseUser(data);
        setUser(mapped);
        saveStoredSession({ ...stored, user: data });
        return mapped;
    };

    const logout = async () => {
        const stored = readStoredSession();
        if (supabaseConfigured && stored?.access_token) {
            try {
                await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
                    method: 'POST',
                    headers: {
                        apikey: SUPABASE_ANON_KEY,
                        Authorization: `Bearer ${stored.access_token}`,
                    },
                });
            } catch {
                // Ignore network failure on logout
            }
        }
        saveStoredSession(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: Boolean(user),
                loading,
                login,
                register,
                logout,
                updateProfile,
                supabaseConfigured,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
