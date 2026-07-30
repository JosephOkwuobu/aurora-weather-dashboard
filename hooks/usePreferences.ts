"use client";

import { useEffect, useState } from "react";

import {
  getPreferences,
  savePreferences,
} from "@/lib/preferences";

import { UserPreferences } from "@/types/preferences";

export default function usePreferences() {
  const [preferences, setPreferences] =
    useState<UserPreferences>(getPreferences());

  function updatePreferences(
    updated: UserPreferences
  ) {
    setPreferences(updated);
    savePreferences(updated);
  }

  useEffect(() => {
    setPreferences(getPreferences());
  }, []);

  return {
    preferences,
    updatePreferences,
  };
}