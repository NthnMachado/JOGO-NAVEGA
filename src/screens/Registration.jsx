import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import logo from '../assets/logo.jpg';

const Registration = ({ onNavigate }) => {
    const { saveUser } = useUser();
    const [name, setName] = useState('');
    const [grade, setGrade] = useState('1º Ano');
    const [error, setError] = useState('');

    const handleStart = () => {
        if (!name.trim()) {
            setError('Por favor, digite seu nome.');
            return;
        }
        saveUser(name, grade);
        onNavigate('menu');
    };

    const fundamental = ['1º Ano', '2º Ano', '3º Ano', '4º Ano', '5º Ano', '6º Ano', '7º Ano', '8º Ano', '9º Ano'];
    const medio = ['1º Ano Médio', '2º Ano Médio', '3º Ano Médio'];

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '400px', textAlign: 'center' }}>
                <img src={logo} alt="Museu de Navegantes" style={{ width: '120px', marginBottom: 'var(--spacing-md)', borderRadius: 'var(--radius-md)' }} />

                <h1 className="title" style={{ marginBottom: 'var(--spacing-sm)' }}>Bem-vindo!</h1>
                <p style={{ marginBottom: 'var(--spacing-lg)', color: '#666' }}>Vamos conhecer Navegantes?</p>

                <div style={{ marginBottom: 'var(--spacing-md)', textAlign: 'left' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 'bold', color: 'var(--color-primary)' }}>Seu Nome:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Arthur"
                        style={{
                            width: '100%',
                            padding: '12px',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid #e0e0e0',
                            fontSize: 'var(--font-size-base)',
                            backgroundColor: '#f8f9fa'
                        }}
                    />
                </div>

                <div style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'left' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 'bold', color: 'var(--color-primary)' }}>Sua Série:</label>
                    <select
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '12px',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid #e0e0e0',
                            fontSize: 'var(--font-size-base)',
                            backgroundColor: '#f8f9fa'
                        }}
                    >
                        <optgroup label="Ensino Fundamental">
                            {fundamental.map(g => <option key={g} value={g}>{g}</option>)}
                        </optgroup>
                        <optgroup label="Ensino Médio">
                            {medio.map(g => <option key={g} value={g}>{g}</option>)}
                        </optgroup>
                    </select>
                </div>

                {error && <p style={{ color: 'var(--color-error)', marginBottom: 'var(--spacing-md)' }}>{error}</p>}

                <button
                    onClick={handleStart}
                    style={{
                        width: '100%',
                        padding: '16px',
                        backgroundColor: 'var(--color-accent)',
                        color: 'var(--color-text)',
                        fontSize: 'var(--font-size-heading)',
                        fontWeight: 'bold',
                        borderRadius: 'var(--radius-lg)',
                        marginTop: '10px'
                    }}
                >
                    Começar
                </button>
            </div>
        </div>
    );
};

export default Registration;
