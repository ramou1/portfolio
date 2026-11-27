"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { FiSearch, FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Project } from "@/models/Project";
import { searchableCopy } from "@/i18n/copy";
import { useI18n } from "@/i18n/LocaleProvider";

interface SearchProps {
  className?: string;
  allProjects: Project[];
  onSearch: (results: Project[] | null) => void;
}

export default function Search({ className = "", allProjects, onSearch }: SearchProps) {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const RESULTS_PER_PAGE = 8;
  const MIN_SEARCH_LENGTH = 3;

  // Memoize the onSearch callback
  const memoizedOnSearch = useCallback(onSearch, []);

  // Função para filtrar projetos
  const filterProjects = (term: string): Project[] => {
    if (!term.trim() || term.length < MIN_SEARCH_LENGTH) return [];
    
    const normalizedTerm = term.toLowerCase().trim();
    
    return allProjects.filter(project => {
      const titleMatch = searchableCopy(project.title).includes(normalizedTerm);
      const descriptionMatch = searchableCopy(project.description).includes(normalizedTerm);
      const toolsMatch = project.tools ? 
        project.tools.some(tool => tool.toLowerCase().includes(normalizedTerm)) : 
        false;
      
      return titleMatch || descriptionMatch || toolsMatch;
    });
  };

  // Atualiza resultados quando o termo de pesquisa ou página mudar
  useEffect(() => {
    if (searchTerm && searchTerm.length >= MIN_SEARCH_LENGTH) {
      const allResults = filterProjects(searchTerm);
      const startIndex = (currentPage - 1) * RESULTS_PER_PAGE;
      const paginatedResults = allResults.slice(startIndex, startIndex + RESULTS_PER_PAGE);
      memoizedOnSearch(paginatedResults);
    } else {
      memoizedOnSearch(null);
    }
  }, [searchTerm, currentPage, memoizedOnSearch]);

  // Resetar página quando o termo de pesquisa mudar
  useEffect(() => {
    if (searchTerm && searchTerm.length >= MIN_SEARCH_LENGTH) {
      setCurrentPage(1);
    }
  }, [searchTerm]);

  // Manipular clique fora do componente de pesquisa
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node) && 
          event.target instanceof Element && !event.target.closest(".project-result")) {
        if (isOpen && !searchTerm) {
          setIsOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, searchTerm]);

  // Focar no input quando abrir a pesquisa
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const toggleSearch = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setSearchTerm("");
      memoizedOnSearch(null);
      setCurrentPage(1);
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    memoizedOnSearch(null);
    setCurrentPage(1);
    inputRef.current?.focus();
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const totalResults = searchTerm && searchTerm.length >= MIN_SEARCH_LENGTH ? filterProjects(searchTerm).length : 0;
  const totalPages = Math.ceil(totalResults / RESULTS_PER_PAGE);

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="flex items-center justify-center mb-4">
        {!isOpen ? (
          <button
            onClick={toggleSearch}
            className="p-2 rounded-full text-[var(--accent-color)] hover:bg-white/80 transition-all duration-300 flex items-center space-x-2"
            aria-label={t.searchProjects}
          >
            <FiSearch size={24} />
            <span className="text-sm font-medium">{t.searchProjects}</span>
          </button>
        ) : (
          <div className="w-full max-w-2xl relative">
            <div className="flex items-center border-2 border-[var(--accent-color)] rounded-full px-4 py-2 bg-gray-20">
              <FiSearch size={20} className="text-gray-500 mr-2" />
              <input
                ref={inputRef}
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-grow border-none focus:outline-none text-sm"
                autoComplete="off"
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="ml-2 p-1 text-gray-500 hover:text-gray-800 transition-colors"
                  aria-label={t.clearSearch}
                >
                  <FiX size={20} />
                </button>
              )}
            </div>
            {searchTerm && searchTerm.length >= MIN_SEARCH_LENGTH && totalResults > 0 && (
              <div className="mt-2 text-center text-sm text-gray-600">
                {t.showing} {((currentPage - 1) * RESULTS_PER_PAGE) + 1} - {Math.min(currentPage * RESULTS_PER_PAGE, totalResults)} {t.of} {totalResults} {t.results}
              </div>
            )}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-2 space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-1 rounded-full ${currentPage === 1 ? 'text-gray-400' : 'text-[var(--accent-color)] hover:bg-white/80'}`}
                  aria-label={t.previousPage}
                >
                  <FiChevronLeft size={20} />
                </button>
                <span className="text-sm text-gray-600">
                  {t.page} {currentPage} {t.of} {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-1 rounded-full ${currentPage === totalPages ? 'text-gray-400' : 'text-[var(--accent-color)] hover:bg-white/80'}`}
                  aria-label={t.nextPage}
                >
                  <FiChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}