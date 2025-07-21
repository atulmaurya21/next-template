import { JSX } from "react";

export interface Instruction {
  id: string;
  instruction_type: number;
  instructions_text: string;
  status: number;
  created_at: string;
  updated_at: string;
}

export interface InstructionMap {
  [key: number]: string;
}

export interface InstructionRow {
  id: string;
  instruction_type: string;
  instructions_text: string;
  status: string;
  created_at: string;
  updated_at: string;
  actions: JSX.Element;
}
