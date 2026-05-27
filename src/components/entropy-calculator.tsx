
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ResultsDisplay } from "@/components/results-display";
import { Shield } from "lucide-react";

export function EntropyCalculator() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    if (!input) {
      setResults([]);
      return;
    }

    const entropyPerChar = calculateShannonEntropy(input);
    const totalEntropy = entropyPerChar * input.length;
    const combinations = Math.pow(2, totalEntropy);
    
    // Assumed PBKDF2 hashes per second (e.g., 10,000)
    const hashesPerSecond = 10000;
    const secondsToCrack = combinations / hashesPerSecond;

    setResults([
      { label: 'Entropy per Character', value: `${entropyPerChar.toFixed(4)} bits` },
      { label: 'Total Bits of Entropy', value: `${totalEntropy.toFixed(2)} bits`, isEmphasized: true },
      { label: 'Total Combinations', value: combinations.toExponential(2) },
      { label: 'Estimated Crack Time (10k H/s)', value: formatTime(secondsToCrack), isEmphasized: true }
    ]);
  }, [input]);

  function calculateShannonEntropy(text: string) {
    if (!text) return 0;
    const frequencies: Record<string, number> = {};
    for (const char of text) {
      frequencies[char] = (frequencies[char] || 0) + 1;
    }
    const length = text.length;
    let entropy = 0;
    for (const char in frequencies) {
      const p = frequencies[char] / length;
      entropy -= p * Math.log2(p);
    }
    return entropy;
  }

  function formatTime(seconds: number) {
    if (seconds === Infinity) return "Undetermined (Extremely High)";
    if (seconds < 1) return "< 1 second";
    if (seconds < 60) return `${Math.floor(seconds)} seconds`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.floor(seconds / 86400)} days`;
    if (seconds < 31536000000) return `${Math.floor(seconds / 31536000)} years`;
    return "Centuries+";
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <CardTitle>Cryptographic Entropy Evaluator</CardTitle>
          </div>
          <CardDescription>
            Analyze the Shannon entropy of your strings to assess cryptographic strength.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Input String / Token</label>
            <Textarea 
              placeholder="Paste your token, password, or cryptographic string here..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="font-mono min-h-[120px]"
            />
          </div>
          <ResultsDisplay results={results} title="Entropy Metrics" />
        </CardContent>
      </Card>
    </div>
  );
}
