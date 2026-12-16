"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  SERVICES,
  type ServiceCategory,
  type ServiceDetail,
  type ServiceSlug,
} from "@/data/marketing";

interface SiteContextValue {
  serviceCategory: ServiceCategory;
  setServiceCategory: (category: ServiceCategory) => void;
  activeModal: ServiceDetail | null;
  openServiceModal: (slug: ServiceSlug) => void;
  closeModal: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  selectedService: string;
  setSelectedService: (service: string) => void;
  requestModalService: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [serviceCategory, setServiceCategory] =
    useState<ServiceCategory>("all");
  const [activeModal, setActiveModal] = useState<ServiceDetail | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openServiceModal = useCallback((slug: ServiceSlug) => {
    const item = SERVICES[slug];
    if (item) setActiveModal(item);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const requestModalService = useCallback(() => {
    if (activeModal?.serviceOption) {
      setSelectedService(activeModal.serviceOption);
    }
    setActiveModal(null);
  }, [activeModal]);

  useEffect(() => {
    document.body.style.overflow = activeModal || drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeModal, drawerOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModal(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        serviceCategory,
        setServiceCategory,
        activeModal,
        openServiceModal,
        closeModal,
        drawerOpen,
        setDrawerOpen,
        selectedService,
        setSelectedService,
        requestModalService,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}
