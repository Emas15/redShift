"use client";

import { useSyncExternalStore } from "react";

export type LabIdentity = "user" | "group" | "role";

export type LabResult = "success" | "denied" | "missing-bucket" | "need-choice" | null;

export type LabState = {
  identity: LabIdentity | null;
  rawCreated: boolean;
  cleanCreated: boolean;
  rawPublic: boolean;
  cleanPublic: boolean;
  result: LabResult;
};

export const emptyLab: LabState = {
  identity: null,
  rawCreated: false,
  cleanCreated: false,
  rawPublic: false,
  cleanPublic: false,
  result: null,
};

const LAB_EVENT = "redshift-lab-change";

type Slot = { cache: string; state: LabState };

const slots = new Map<string, Slot>();

function slotFor(key: string) {
  const found = slots.get(key);
  if (found) return found;
  const created = { cache: "", state: emptyLab };
  slots.set(key, created);
  return created;
}

function readLab(key: string): LabState {
  const slot = slotFor(key);
  const raw = sessionStorage.getItem(key) ?? "";
  if (raw === slot.cache) return slot.state;
  slot.cache = raw;
  if (!raw) {
    slot.state = emptyLab;
    return slot.state;
  }
  try {
    slot.state = { ...emptyLab, ...JSON.parse(raw) };
  } catch {
    slot.state = emptyLab;
  }
  return slot.state;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(LAB_EVENT, onStoreChange);
  return () => window.removeEventListener(LAB_EVENT, onStoreChange);
}

export function writeLab(key: string, next: LabState) {
  const raw = JSON.stringify(next);
  const slot = slotFor(key);
  sessionStorage.setItem(key, raw);
  slot.cache = raw;
  slot.state = next;
  window.dispatchEvent(new Event(LAB_EVENT));
}

export function useLabState(key: string) {
  return useSyncExternalStore(
    subscribe,
    () => readLab(key),
    () => emptyLab,
  );
}

const TASK_KEY = "redshift-lab-task";
const TASK_EVENT = "redshift-lab-task";
let taskCache = "";
let taskValue = "";

function readTask() {
  const raw = sessionStorage.getItem(TASK_KEY) ?? "";
  if (raw === taskCache) return taskValue;
  taskCache = raw;
  taskValue = raw;
  return taskValue;
}

function subscribeTask(onStoreChange: () => void) {
  window.addEventListener(TASK_EVENT, onStoreChange);
  return () => window.removeEventListener(TASK_EVENT, onStoreChange);
}

export function writeLabTask(value: string) {
  sessionStorage.setItem(TASK_KEY, value);
  taskCache = value;
  taskValue = value;
  window.dispatchEvent(new Event(TASK_EVENT));
}

export function useLabTask() {
  return useSyncExternalStore(subscribeTask, readTask, () => "");
}
