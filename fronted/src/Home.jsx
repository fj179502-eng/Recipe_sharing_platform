import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to RecipeHub</h1>
      <p style={styles.subtitle}>Discover and share your favorite recipes.</p>
      
      <div style={styles.buttonContainer}>
        <Link 
          to="/recipes" 
          style={styles.primaryButton}
        >
          Browse Recipes
        </Link>
        <Link 
          to="/register" 
          style={styles.secondaryButton}
        >
          Create an account
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '3rem 1rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#065f46',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#4b5563',
    marginBottom: '2rem',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  primaryButton: {
    backgroundColor: '#059669',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    textDecoration: 'none',
    fontWeight: '500',
    display: 'inline-block',
    transition: 'all 0.3s',
  },
  secondaryButton: {
    backgroundColor: 'white',
    color: '#059669',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    textDecoration: 'none',
    fontWeight: '500',
    border: '2px solid #059669',
    display: 'inline-block',
    transition: 'all 0.3s',
  }
};