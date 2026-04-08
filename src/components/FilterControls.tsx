import React from 'react';
import styled from 'styled-components';
import type {VisibilityFilter} from '../types/todo';

const FilterWrapper = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const FilterButton = styled.button<{ active: boolean }>`
  padding: 8px 16px;
  border: 1px solid #007bff;
  border-radius: 4px;
  background-color: ${props => props.active ? '#007bff' : 'white'};
  color: ${props => props.active ? 'white' : '#007bff'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background-color: #007bff;
    color: white;
  }
`;

interface FilterControlsProps {
  currentFilter: VisibilityFilter;
  onFilterChange: (filter: VisibilityFilter) => void;
}

export const FilterControls: React.FC<FilterControlsProps> = ({ 
  currentFilter, 
  onFilterChange 
}) => {
  return (
    <FilterWrapper role="group" aria-label="Filter tasks">
      <FilterButton
        active={currentFilter === 'all'}
        onClick={() => onFilterChange('all')}
        aria-pressed={currentFilter === 'all'}
      >
        All
      </FilterButton>
      <FilterButton
        active={currentFilter === 'active'}
        onClick={() => onFilterChange('active')}
        aria-pressed={currentFilter === 'active'}
      >
        Active
      </FilterButton>
      <FilterButton
        active={currentFilter === 'done'}
        onClick={() => onFilterChange('done')}
        aria-pressed={currentFilter === 'done'}
      >
        Done
      </FilterButton>
    </FilterWrapper>
  );
};
