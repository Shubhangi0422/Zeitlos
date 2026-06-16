import React from 'react';

const About = () => {
  return (
    <div className="py-24 bg-zeitlos-cream min-h-screen text-zeitlos-black">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-12 space-y-16">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <span className="text-[10px] tracking-[0.3em] uppercase text-zeitlos-gold font-bold">
            The Zeitlos Ethos
          </span>
          <h1 className="font-sans font-black text-4xl md:text-6xl text-zeitlos-black tracking-luxury uppercase">
            About Zeitlos
          </h1>
          <p className="font-serif italic text-lg text-zeitlos-grey">
            "Timeless Elegance. Modern Luxury."
          </p>
        </div>

        {/* Brand Image Banner */}
        <div className="h-96 w-full rounded-lg overflow-hidden border border-zeitlos-black/5 shadow-md">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200"
            alt="Zeitlos Atelier"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Narrative Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm leading-relaxed text-zeitlos-black/90">
          <div className="space-y-4 font-medium">
            <h3 className="font-sans font-bold text-lg uppercase tracking-wide text-zeitlos-black border-b border-zeitlos-black/5 pb-2">
              Our Vision
            </h3>
            <p>
              ZEITLOS, meaning "timeless" in German, was founded on a simple premise: utility-driven streetwear doesn't need to be ephemeral. We create structural clothing that acts as a canvas for self-expression.
            </p>
            <p>
              By fusing heavy organic loopback cotton, structural paneling, and drop-shoulder silhouettes, we craft streetwear uniforms that stand the test of time, both physically and aesthetically.
            </p>
          </div>
          <div className="space-y-4 font-medium">
            <h3 className="font-sans font-bold text-lg uppercase tracking-wide text-zeitlos-black border-b border-zeitlos-black/5 pb-2">
              Our Process
            </h3>
            <p>
              We prioritize organic textiles, heavy weights (240GSM to 450GSM), and high-density detailing like textured puff printing and double-lined reinforcements. Every pocket placement on our utility cargos and every hood double-seam on our hoodies is meticulously engineered.
            </p>
            <p>
              We produce in highly limited drops to reduce industrial waste and ensure that each garment retains its high-end exclusivity. 
            </p>
          </div>
        </div>

        {/* Core Values Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-zeitlos-black/10">
          <div className="text-center p-6 bg-white border border-zeitlos-black/5 rounded-lg shadow-sm">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-zeitlos-gold mb-2">Heavyweight Quality</h4>
            <p className="text-[11px] text-zeitlos-grey leading-relaxed font-semibold">
              Made with 240GSM+ heavy cotton for robust structural integrity and comfort.
            </p>
          </div>
          <div className="text-center p-6 bg-white border border-zeitlos-black/5 rounded-lg shadow-sm">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-zeitlos-gold mb-2">Sustainable Drops</h4>
            <p className="text-[11px] text-zeitlos-grey leading-relaxed font-semibold">
              Limited run releases focused on durability and zero-waste patterns.
            </p>
          </div>
          <div className="text-center p-6 bg-white border border-zeitlos-black/5 rounded-lg shadow-sm">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-zeitlos-gold mb-2">Structural Fits</h4>
            <p className="text-[11px] text-zeitlos-grey leading-relaxed font-semibold">
              Dropped shoulders, double-lined hoods, and tactical canvas webbing attachments.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
