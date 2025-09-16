"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const tokenData = [
  { name: "Treasury", value: 23.5, color: "#1e3a8a" }, // dark blue
  { name: "Other", value: 22.5, color: "#6ee7b7" }, // light green/mint
  { name: "Liquidity", value: 20, color: "#3b82f6" }, // bright blue
  { name: "Ecosystem", value: 19, color: "#14b8a6" }, // teal/green
  { name: "Community Sale & LPads", value: 15, color: "#374151" }, // dark gray
]

export function TokenomicsSection() {
  return (
    <section id="tokenomics" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Tokenomics
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Token Details */}
          <div className="space-y-6">
            <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Initial values</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                  <span className="font-semibold">FDV</span>
                  <span className="text-primary font-bold">$ 96.00M</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
              <CardHeader>
                <CardTitle className="text-2xl text-secondary">Token allocation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                  <span className="font-semibold">Total supply:</span>
                  <span className="text-primary font-bold">300.00M</span>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <div className="font-semibold mb-2">Unlock Schedule:</div>
                  <div className="text-sm text-muted-foreground">
                    28.5% unlock before TGE and gradually unlock within 6 months
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
              <CardHeader>
                <CardTitle className="text-2xl text-secondary">Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tokenData.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <span className="font-bold text-foreground">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <img src="/images/tokenomics-chart.png" alt="Tokenomics Distribution Chart" className="max-w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
