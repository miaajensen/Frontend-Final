
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext';

// A small component that lets us test the authentication functions
function AuthTestComponent() {
    const {
        user,
        isAuthenticated,
        register,
        login,
        logout,
    } = useAuth();

    return (
        <div>
            <p data-testid="authentication-status">
                {isAuthenticated ? 'Logged in' : 'Logged out'}
            </p>

            <p data-testid="username">
                {user?.username || 'No user'}
            </p>

            <button onClick={() => register(
                'testuser',
                'test@example.com',
                'Password123'
            )}>
                Register
            </button>

            <button onClick={() => login(
                'testuser',
                'Password123'
            )}>
                Login
            </button>

            <button onClick={logout}>
                Logout
            </button>
        </div>
    );
}

describe('AuthContext', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('registers a new user successfully', () => {
        render(
            <AuthProvider>
                <AuthTestComponent />
            </AuthProvider>
        );

        fireEvent.click(screen.getByRole('button', {
            name: 'Register',
        }));

        const users = JSON.parse(
            localStorage.getItem('registeredUsers')
        );

        expect(users).toHaveLength(1);
        expect(users[0].username).toBe('testuser');
    });

    it('does not register a duplicate user', () => {
        render(
            <AuthProvider>
                <AuthTestComponent />
            </AuthProvider>
        );

        fireEvent.click(screen.getByRole('button', {
            name: 'Register',
        }));

        // Register the same user again
        fireEvent.click(screen.getByRole('button', {
            name: 'Register',
        }));

        const users = JSON.parse(
            localStorage.getItem('registeredUsers')
        );

        expect(users).toHaveLength(1);
    });

    it('logs in a registered user', () => {
        localStorage.setItem(
            'registeredUsers',
            JSON.stringify([
                {
                    username: 'testuser',
                    email: 'test@example.com',
                    password: 'Password123',
                    role: 'regular',
                },
            ])
        );

        render(
            <AuthProvider>
                <AuthTestComponent />
            </AuthProvider>
        );

        fireEvent.click(screen.getByRole('button', {
            name: 'Login',
        }));

        expect(
            screen.getByTestId('authentication-status')
        ).toHaveTextContent('Logged in');

        expect(
            screen.getByTestId('username')
        ).toHaveTextContent('testuser');
    });

    it('logs out the current user', () => {
        localStorage.setItem(
            'registeredUsers',
            JSON.stringify([
                {
                    username: 'testuser',
                    email: 'test@example.com',
                    password: 'Password123',
                    role: 'regular',
                },
            ])
        );

        render(
            <AuthProvider>
                <AuthTestComponent />
            </AuthProvider>
        );

        fireEvent.click(screen.getByRole('button', {
            name: 'Login',
        }));

        fireEvent.click(screen.getByRole('button', {
            name: 'Logout',
        }));

        expect(
            screen.getByTestId('authentication-status')
        ).toHaveTextContent('Logged out');

        expect(localStorage.getItem('currentUser')).toBeNull();
    });
});
