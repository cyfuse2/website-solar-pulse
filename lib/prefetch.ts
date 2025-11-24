"use client";

import { useEffect } from "react";

// Cache simples em memória
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 30000; // 30 segundos

export function prefetchAdminData() {
  const endpoints = [
    "/api/admin/projects",
    "/api/admin/clients",
    "/api/admin/messages",
    "/api/admin/quotes",
  ];

  endpoints.forEach((endpoint) => {
    const cached = cache.get(endpoint);
    const now = Date.now();

    // Se não está em cache ou expirou, busca novamente
    if (!cached || now - cached.timestamp > CACHE_DURATION) {
      fetch(endpoint)
        .then((res) => res.json())
        .then((data) => {
          cache.set(endpoint, { data, timestamp: now });
        })
        .catch((error) => {
          console.error(`Erro ao prefetch ${endpoint}:`, error);
        });
    }
  });
}

export function getCachedData(endpoint: string) {
  const cached = cache.get(endpoint);
  const now = Date.now();

  if (cached && now - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  return null;
}

export function usePrefetch() {
  useEffect(() => {
    // Prefetch ao montar o componente
    prefetchAdminData();

    // Refresh cache a cada 30 segundos
    const interval = setInterval(() => {
      prefetchAdminData();
    }, CACHE_DURATION);

    return () => clearInterval(interval);
  }, []);
}
