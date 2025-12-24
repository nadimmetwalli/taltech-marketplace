import React from 'react';
import { Shield, CheckCircle, Users } from "lucide-react";

const TrustBar = () => {
  return (
    <section className="py-12 md:py-16 bg-surface-subtle">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          {/*Trust Badge*/}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cherry-light border border-cherry/20 mb-6">
            <Shield className="w-4 h-4 text-cherry"/>
            <span className="text-sm font-medium text-cherry">Turvaline kogukond</span>
          </div>

          <h2 className="font-poppins text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ainult kontrollitud @taltech.ee kasutajad
          </h2>

          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Iga ostja ja müüja on kontrollitud TalTechi tudeng. Kauple südamerahuga, teades, et tehingu teine pool on alati sinu kaastudeng.
          </p>

          {/* Trust stats */}
          <div className="grid grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-background mx-auto mb-3 flex items-center justify-center shadow-soft">
                <Users className="w-5 h-5 text-cherry"/>
              </div>

              <p className="font-poppins text-2xl font-bold text-foreground">2400+</p>
              <p className="text-sm text-muted-foreground">Tudengit</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-background mx-auto mb-3 flex items-center justify-center shadow-soft">
                <CheckCircle className="w-5 h-5 text-cherry"/>
              </div>
              <p className="font-poppins text-2xl font-bold text-foreground">8+</p>
              <p className="text-sm text-muted-foreground">Kategooriat</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-background mx-auto mb-3 flex items-center justify-center shadow-soft">
                <Shield className="w-5 h-5 text-cherry" />
              </div>
              <p className="font-poppins text-2xl font-bold text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Kontrollitud kasutajad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustBar;