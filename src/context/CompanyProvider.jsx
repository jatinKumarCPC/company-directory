// src/context/CompanyProvider.jsx
import React, { useReducer, useEffect } from 'react';
import { CompanyContext } from './CompanyContext';
import { companyService } from '../Services/api'; 

const initialState = {
  companies: [],
  filteredCompanies: [],
  loading: false,
  error: null,
  filters: {
    name: '',
    industry: '',
    location: '',
    size: ''
  },
  sortBy: 'name',
  sortOrder: 'asc',
  currentPage: 1,
  itemsPerPage: 12
};

function companyReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_COMPANIES':
      return { 
        ...state, 
        companies: action.payload,
        filteredCompanies: action.payload,
        loading: false 
      };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_FILTERS': {
      // Wrap in block with braces
      const newFilters = { ...state.filters, ...action.payload };
      return { ...state, filters: newFilters, currentPage: 1 };
    }
    
    case 'SET_SORT':
      return { ...state, ...action.payload };
    
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    
    case 'APPLY_FILTERS_AND_SORT': {
      // Wrap in block with braces
      let filtered = state.companies;
      
      // Apply filters
      if (state.filters.name) {
        filtered = filtered.filter(company =>
          company.name.toLowerCase().includes(state.filters.name.toLowerCase())
        );
      }
      
      if (state.filters.industry) {
        filtered = filtered.filter(company =>
          company.industry === state.filters.industry
        );
      }
      
      if (state.filters.location) {
        filtered = filtered.filter(company =>
          company.location === state.filters.location
        );
      }
      
      if (state.filters.size) {
        filtered = filtered.filter(company =>
          company.size === state.filters.size
        );
      }
      
      // Apply sorting
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[state.sortBy];
        const bValue = b[state.sortBy];
        
        if (state.sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
      
      return { ...state, filteredCompanies: filtered };
    }
    
    default:
      return state;
  }
}

export function CompanyProvider({ children }) {
  const [state, dispatch] = useReducer(companyReducer, initialState);

  // Load companies on component mount
  useEffect(() => {
    loadCompanies();
  }, []);

  // Apply filters and sorting when dependencies change
  useEffect(() => {
    dispatch({ type: 'APPLY_FILTERS_AND_SORT' });
  }, [state.filters, state.sortBy, state.sortOrder, state.companies]);

  const loadCompanies = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const companies = await companyService.getCompanies();
      dispatch({ type: 'SET_COMPANIES', payload: companies });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const setFilters = (filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const setSort = (sortBy, sortOrder) => {
    dispatch({ type: 'SET_SORT', payload: { sortBy, sortOrder } });
  };

  const setPage = (page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  };

  const value = {
    ...state,
    setFilters,
    setSort,
    setPage,
    reloadCompanies: loadCompanies
  };

  return (
    <CompanyContext.Provider value={value}>
      {children}
    </CompanyContext.Provider>
  );
}