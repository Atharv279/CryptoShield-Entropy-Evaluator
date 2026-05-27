import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Lock, Fingerprint, Database, ArrowRight } from "lucide-react";
import Link from "next/link";
import { AdPlaceholder } from "@/components/ad-placeholder";
import { EntropyCalculator } from "@/components/entropy-calculator";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background border-b">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Cryptographic Entropy Evaluator
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Measure the mathematical randomness and strength of your security tokens using Shannon's Entropy formula.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full max-w-5xl mx-auto px-4">
        <AdPlaceholder variant="leaderboard" label="Top Banner" />
      </div>

      <section className="w-full py-12">
        <EntropyCalculator />
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
            <Card>
              <CardHeader>
                <Lock className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Security Hardening</CardTitle>
                <CardDescription>
                  Identify weak passwords and tokens before they become a liability.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Fingerprint className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Shannon Analysis</CardTitle>
                <CardDescription>
                  Utilize advanced information theory to quantify unpredictability.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Database className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Brute Force Testing</CardTitle>
                <CardDescription>
                  Simulate attack timelines against standard hashing delays.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <div className="w-full max-w-5xl mx-auto px-4 mt-12">
        <AdPlaceholder variant="banner" label="Footer Banner" />
      </div>
    </div>
  );
}
