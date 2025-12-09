import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        name: '',
        grade: ''
    });

    const saveUser = (name, grade) => {
        setUser({ name, grade });
        // Optional: Save to localStorage here if needed for persistence across reloads
        localStorage.setItem('navegantes_user', JSON.stringify({ name, grade }));
    };

    return (
        <UserContext.Provider value={{ user, saveUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
