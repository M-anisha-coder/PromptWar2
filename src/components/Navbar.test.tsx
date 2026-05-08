import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { describe, it, expect, vi } from 'vitest';

// Mock Firebase auth
vi.mock('../lib/firebase', () => ({
  auth: {
    currentUser: null,
  },
  signInWithGoogle: vi.fn(),
  logout: vi.fn(),
}));

// Mock firebase/auth hooks
vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn((auth, cb) => {
    cb(null);
    return () => {};
  }),
  getAuth: vi.fn(),
}));

describe('Navbar Component', () => {
  it('renders sign in button when user is not authenticated', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/Sign In/i)).toBeInTheDocument();
  });

  it('contains the application name', () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/Roam/i)).toBeInTheDocument();
    expect(screen.getByText(/AI/i)).toBeInTheDocument();
  });
});
