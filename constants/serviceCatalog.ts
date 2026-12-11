/**
 * Trimly Partner — Unified Service Catalog
 * Organized by Gender (MEN / WOMEN) → Type (Hair Style / Beauty Treatment)
 * while preserving backward-compatible backend category mapping for Client App filters.
 *
 * NOTE: This catalog is a suggestion helper ONLY — partners can always search
 * and enter any custom or local hairstyle/service name freely.
 */

export type ServiceGender = "men" | "women";
export type ServiceTrack = "hair_style" | "beauty_treatment";

export interface CatalogServiceEntry {
  name: string;
  backendCategory: string;
  defaultDuration: string;
}

export const SERVICE_CATALOG: Record<
  ServiceGender,
  Record<ServiceTrack, CatalogServiceEntry[]>
> = {
  men: {
    hair_style: [
      { name: "Low Fade", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "Mid Fade", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "High / Skin Fade", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "Drop Fade", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "Burst Fade / Mohawk Fade", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "Taper Fade & Lineup", backendCategory: "Haircuts & Styling", defaultDuration: "40" },
      { name: "Buzz Cut & Edge-Up", backendCategory: "Haircuts & Styling", defaultDuration: "30" },
      { name: "Caesar Cut", backendCategory: "Haircuts & Styling", defaultDuration: "35" },
      { name: "Crew Cut", backendCategory: "Haircuts & Styling", defaultDuration: "35" },
      { name: "Pompadour / Comb Over", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "Line Up / Shape Up", backendCategory: "Haircuts & Styling", defaultDuration: "20" },
      { name: "Textured Crop / Scissor Cut", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "Beard + Haircut Combo", backendCategory: "Haircuts & Styling", defaultDuration: "60" },
      { name: "Afro Shape-Up & Sponge Curls", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "360 Waves Cut & Brush Session", backendCategory: "Haircuts & Styling", defaultDuration: "45" },
      { name: "Full Straight Razor Head Shave", backendCategory: "Beard & Shave", defaultDuration: "30" },
      { name: "Hair Design / Freestyle Artwork", backendCategory: "Extra Services", defaultDuration: "30" },
      { name: "Enhancements (Hair Fibers / Airbrush)", backendCategory: "Extra Services", defaultDuration: "15" },
      { name: "Cornrows (Men & Women)", backendCategory: "Braids & Locs", defaultDuration: "90" },
      { name: "Dreadlocks Starter (Coils / Interlocking)", backendCategory: "Braids & Locs", defaultDuration: "120" },
      { name: "Dreadlocks Retwist & Style", backendCategory: "Braids & Locs", defaultDuration: "90" },
      { name: "Barrel Twists / Two-Strand Twists (Men & Women)", backendCategory: "Braids & Locs", defaultDuration: "90" },
      { name: "Full Hair Bleach / Platinum Blonde", backendCategory: "Color & Treatments", defaultDuration: "60" },
      { name: "Single Process Permanent Color", backendCategory: "Color & Treatments", defaultDuration: "60" },
      { name: "Root Touch-Up & Grey Blending", backendCategory: "Color & Treatments", defaultDuration: "45" },
      { name: "Kids' Boy Haircut & Lineup", backendCategory: "Haircuts & Styling", defaultDuration: "30" },
    ],
    beauty_treatment: [
      { name: "Beard Trim & Sculpting", backendCategory: "Beard & Shave", defaultDuration: "25" },
      { name: "Hot Towel Shave", backendCategory: "Beard & Shave", defaultDuration: "30" },
      { name: "Beard Lineup & Razor Edge", backendCategory: "Beard & Shave", defaultDuration: "20" },
      { name: "Beard Dye / Enhancement & Tint", backendCategory: "Beard & Shave", defaultDuration: "25" },
      { name: "Beard Conditioning & Oil Treatment", backendCategory: "Beard & Shave", defaultDuration: "20" },
      { name: "Mustache Trim & Styling", backendCategory: "Beard & Shave", defaultDuration: "15" },
      { name: "Goatee Sculpting & Lineup", backendCategory: "Beard & Shave", defaultDuration: "15" },
      { name: "Eyebrow Shaping / Slit", backendCategory: "Extra Services", defaultDuration: "15" },
      { name: "Nose & Ear Waxing", backendCategory: "Extra Services", defaultDuration: "15" },
      { name: "Shampoo & Scalp Massage", backendCategory: "Extra Services", defaultDuration: "20" },
      { name: "Dandruff & Dry Scalp Therapy", backendCategory: "Color & Treatments", defaultDuration: "40" },
      { name: "Scalp Detox, Steam & Trim", backendCategory: "Silk Press & Natural Hair", defaultDuration: "45" },
      { name: "Deep Cleansing Facial", backendCategory: "Skincare & Facials", defaultDuration: "45" },
      { name: "Blackhead & Pore Extraction", backendCategory: "Skincare & Facials", defaultDuration: "35" },
      { name: "Charcoal Detox Mask", backendCategory: "Skincare & Facials", defaultDuration: "30" },
      { name: "Hydrating Steam & Glow Facial", backendCategory: "Skincare & Facials", defaultDuration: "45" },
      { name: "Exfoliating Face Scrub", backendCategory: "Skincare & Facials", defaultDuration: "30" },
      { name: "Anti-Aging & Vitamin C Facial", backendCategory: "Skincare & Facials", defaultDuration: "45" },
      { name: "Classic Manicure", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "40" },
      { name: "Classic Spa Pedicure", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "45" },
    ],
  },
  women: {
    hair_style: [
      { name: "Women's Pixie Cut & Styling", backendCategory: "Haircuts & Styling", defaultDuration: "60" },
      { name: "Women's Bob Cut & Blunt Trim", backendCategory: "Haircuts & Styling", defaultDuration: "60" },
      { name: "Women's Layered Haircut & Blowout", backendCategory: "Haircuts & Styling", defaultDuration: "60" },
      { name: "Bangs / Fringe Trim", backendCategory: "Haircuts & Styling", defaultDuration: "20" },
      { name: "Wash, Cut & Blow-Dry", backendCategory: "Haircuts & Styling", defaultDuration: "60" },
      { name: "Roller Set & Wrap", backendCategory: "Haircuts & Styling", defaultDuration: "75" },
      { name: "Bridal Updo & Chignon Styling", backendCategory: "Silk Press & Natural Hair", defaultDuration: "90" },
      { name: "Sleek Bun & Ponytail Styling", backendCategory: "Silk Press & Natural Hair", defaultDuration: "60" },
      { name: "Sleek Frontal Ponytail", backendCategory: "Weaves & Extensions", defaultDuration: "90" },
      { name: "Kids' Girl Haircut & Styling", backendCategory: "Haircuts & Styling", defaultDuration: "40" },
      { name: "Box Braids", backendCategory: "Braids & Locs", defaultDuration: "180" },
      { name: "Knotless Braids (Small / Medium / Large)", backendCategory: "Braids & Locs", defaultDuration: "180" },
      { name: "Boho / Goddess Knotless Braids", backendCategory: "Braids & Locs", defaultDuration: "210" },
      { name: "Cornrows (Men & Women)", backendCategory: "Braids & Locs", defaultDuration: "90" },
      { name: "Stitch Braids", backendCategory: "Braids & Locs", defaultDuration: "120" },
      { name: "Feed-in Braids", backendCategory: "Braids & Locs", defaultDuration: "120" },
      { name: "Lemonade / Side Braids", backendCategory: "Braids & Locs", defaultDuration: "120" },
      { name: "Fulani / Tribal Braids", backendCategory: "Braids & Locs", defaultDuration: "150" },
      { name: "Ghana Weaving / Didi", backendCategory: "Braids & Locs", defaultDuration: "120" },
      { name: "French Curls Braids", backendCategory: "Braids & Locs", defaultDuration: "180" },
      { name: "Senegalese Twists", backendCategory: "Braids & Locs", defaultDuration: "180" },
      { name: "Passion Twists", backendCategory: "Braids & Locs", defaultDuration: "150" },
      { name: "Marley / Havana Twists", backendCategory: "Braids & Locs", defaultDuration: "150" },
      { name: "Spring Twists", backendCategory: "Braids & Locs", defaultDuration: "150" },
      { name: "Micro / Million Braids", backendCategory: "Braids & Locs", defaultDuration: "240" },
      { name: "Faux Locs / Butterfly Locs / Soft Locs", backendCategory: "Braids & Locs", defaultDuration: "180" },
      { name: "Crochet Braids & Latch Hook", backendCategory: "Braids & Locs", defaultDuration: "120" },
      { name: "Dreadlocks Starter (Coils / Interlocking)", backendCategory: "Braids & Locs", defaultDuration: "120" },
      { name: "Dreadlocks Retwist & Style", backendCategory: "Braids & Locs", defaultDuration: "90" },
      { name: "Sisterlocks Installation & Retightening", backendCategory: "Braids & Locs", defaultDuration: "180" },
      { name: "Barrel Twists / Two-Strand Twists (Men & Women)", backendCategory: "Braids & Locs", defaultDuration: "90" },
      { name: "Kids' Braids & Beads", backendCategory: "Braids & Locs", defaultDuration: "90" },
      { name: "Lace Frontal Wig Installation", backendCategory: "Weaves & Extensions", defaultDuration: "120" },
      { name: "Lace Closure Wig Installation", backendCategory: "Weaves & Extensions", defaultDuration: "90" },
      { name: "Glueless Wig Install & Styling", backendCategory: "Weaves & Extensions", defaultDuration: "60" },
      { name: "Custom Wig Making / Construction", backendCategory: "Weaves & Extensions", defaultDuration: "180" },
      { name: "Sew-In Weave (Leave-Out / Closure)", backendCategory: "Weaves & Extensions", defaultDuration: "150" },
      { name: "Versatile / Full Sew-In Weave", backendCategory: "Weaves & Extensions", defaultDuration: "150" },
      { name: "Quick Weave / Bond-In", backendCategory: "Weaves & Extensions", defaultDuration: "90" },
      { name: "Half-Up Half-Down Sew-In", backendCategory: "Weaves & Extensions", defaultDuration: "120" },
      { name: "Tape-In Extensions", backendCategory: "Weaves & Extensions", defaultDuration: "120" },
      { name: "Microlinks / I-Tips Installation", backendCategory: "Weaves & Extensions", defaultDuration: "180" },
      { name: "Clip-In Extensions Styling", backendCategory: "Weaves & Extensions", defaultDuration: "60" },
      { name: "Wig Revamp, Wash & Curling", backendCategory: "Weaves & Extensions", defaultDuration: "90" },
      { name: "Closure / Frontal Maintenance & Tint", backendCategory: "Weaves & Extensions", defaultDuration: "60" },
      { name: "Weave / Wig Takedown & Detangle", backendCategory: "Weaves & Extensions", defaultDuration: "60" },
      { name: "Classic Silk Press", backendCategory: "Silk Press & Natural Hair", defaultDuration: "90" },
      { name: "Deep Condition & Silk Press", backendCategory: "Silk Press & Natural Hair", defaultDuration: "105" },
      { name: "Relaxer Touch-Up & Wrap", backendCategory: "Silk Press & Natural Hair", defaultDuration: "90" },
      { name: "Virgin Hair Relaxer / Texturizer", backendCategory: "Silk Press & Natural Hair", defaultDuration: "105" },
      { name: "Wave Nouveau / Curly Perm", backendCategory: "Silk Press & Natural Hair", defaultDuration: "120" },
      { name: "Wash & Go Curl Definition", backendCategory: "Silk Press & Natural Hair", defaultDuration: "60" },
      { name: "Two-Strand Twist Out / Braid Out", backendCategory: "Silk Press & Natural Hair", defaultDuration: "90" },
      { name: "Bantu Knots & Styling", backendCategory: "Silk Press & Natural Hair", defaultDuration: "75" },
      { name: "Finger Coils / Comb Coils", backendCategory: "Silk Press & Natural Hair", defaultDuration: "75" },
      { name: "Flexi-Rod / Perm Rod Set", backendCategory: "Silk Press & Natural Hair", defaultDuration: "90" },
      { name: "Full Hair Bleach / Platinum Blonde", backendCategory: "Color & Treatments", defaultDuration: "90" },
      { name: "Single Process Permanent Color", backendCategory: "Color & Treatments", defaultDuration: "75" },
      { name: "Semi-Permanent / Rinse Color", backendCategory: "Color & Treatments", defaultDuration: "45" },
      { name: "Highlights / Balayage / Ombré", backendCategory: "Color & Treatments", defaultDuration: "120" },
      { name: "Root Touch-Up & Grey Blending", backendCategory: "Color & Treatments", defaultDuration: "60" },
      { name: "Custom Wig / Bundles Coloring", backendCategory: "Color & Treatments", defaultDuration: "90" },
      { name: "Split Ends Trim & Dusting", backendCategory: "Color & Treatments", defaultDuration: "30" },
    ],
    beauty_treatment: [
      { name: "Keratin / Brazilian Smoothing Treatment", backendCategory: "Color & Treatments", defaultDuration: "120" },
      { name: "Protein Reconstructor Treatment", backendCategory: "Color & Treatments", defaultDuration: "45" },
      { name: "Hot Oil & Deep Moisture Mask", backendCategory: "Color & Treatments", defaultDuration: "45" },
      { name: "Dandruff & Dry Scalp Therapy", backendCategory: "Color & Treatments", defaultDuration: "45" },
      { name: "Hair Steaming & Hydration Treatment", backendCategory: "Color & Treatments", defaultDuration: "45" },
      { name: "Scalp Detox, Steam & Trim", backendCategory: "Silk Press & Natural Hair", defaultDuration: "60" },
      { name: "Shampoo & Scalp Massage", backendCategory: "Extra Services", defaultDuration: "25" },
      { name: "Classic Manicure", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "45" },
      { name: "Classic Spa Pedicure", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "50" },
      { name: "Gel / Shellac Manicure", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "50" },
      { name: "Jelly / Gel Pedicure & Foot Scrub", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "60" },
      { name: "Acrylic Full Set (Tips / Sculpted)", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "90" },
      { name: "Acrylic Refill / Infill", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "60" },
      { name: "Polygel / Builder Gel (BIAB) Nails", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "75" },
      { name: "Press-On Nails Application", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "30" },
      { name: "Nail Art, Chrome & French Tips", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "45" },
      { name: "Acrylic / Gel Soak-Off Removal", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "30" },
      { name: "Paraffin Wax Hand & Foot Treatment", backendCategory: "Nails, Manicure & Pedicure", defaultDuration: "35" },
      { name: "Soft Glam Makeup", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "60" },
      { name: "Full Glam / Evening Makeup", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "75" },
      { name: "Bridal Makeup & Gele Styling", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "120" },
      { name: "Classic Individual Eyelash Extensions", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "90" },
      { name: "Hybrid Eyelash Extensions", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "105" },
      { name: "Volume / Mega Volume Lash Extensions", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "120" },
      { name: "Lash Lift & Tint", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "60" },
      { name: "Strip / Cluster Lashes Application", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "20" },
      { name: "Eyebrow Threading & Waxing", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "20" },
      { name: "Eyebrow Tint & Lamination", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "45" },
      { name: "Microblading / Ombré Powder Brows", backendCategory: "Makeup, Lashes & Brows", defaultDuration: "120" },
      { name: "Deep Cleansing Facial", backendCategory: "Skincare & Facials", defaultDuration: "60" },
      { name: "Blackhead & Pore Extraction", backendCategory: "Skincare & Facials", defaultDuration: "45" },
      { name: "Charcoal Detox Mask", backendCategory: "Skincare & Facials", defaultDuration: "35" },
      { name: "Hydrating Steam & Glow Facial", backendCategory: "Skincare & Facials", defaultDuration: "60" },
      { name: "Exfoliating Face Scrub", backendCategory: "Skincare & Facials", defaultDuration: "35" },
      { name: "Anti-Aging & Vitamin C Facial", backendCategory: "Skincare & Facials", defaultDuration: "60" },
      { name: "Dermaplaning Facial", backendCategory: "Skincare & Facials", defaultDuration: "45" },
      { name: "Full Body / Bikini / Brazilian Waxing", backendCategory: "Skincare & Facials", defaultDuration: "60" },
      { name: "Underarm / Arm / Leg Waxing", backendCategory: "Skincare & Facials", defaultDuration: "40" },
      { name: "Facial / Upper Lip / Chin Waxing", backendCategory: "Skincare & Facials", defaultDuration: "20" },
    ],
  },
};

export function getAllCatalogServiceNames(): string[] {
  const seen = new Set<string>();
  const all: string[] = [];
  (["men", "women"] as ServiceGender[]).forEach((g) => {
    (["hair_style", "beauty_treatment"] as ServiceTrack[]).forEach((t) => {
      SERVICE_CATALOG[g][t].forEach((entry) => {
        if (!seen.has(entry.name)) {
          seen.add(entry.name);
          all.push(entry.name);
        }
      });
    });
  });
  return all;
}

export function resolveBackendCategoryForService(
  serviceName: string,
  fallbackTrack: ServiceTrack = "hair_style"
): { backendCategory: string; defaultDuration: string } {
  const needle = serviceName.trim().toLowerCase();
  for (const g of ["men", "women"] as ServiceGender[]) {
    for (const t of ["hair_style", "beauty_treatment"] as ServiceTrack[]) {
      const match = SERVICE_CATALOG[g][t].find(
        (item) => item.name.toLowerCase() === needle
      );
      if (match) {
        return {
          backendCategory: match.backendCategory,
          defaultDuration: match.defaultDuration,
        };
      }
    }
  }
  return {
    backendCategory:
      fallbackTrack === "beauty_treatment"
        ? "Skincare & Facials"
        : "Haircuts & Styling",
    defaultDuration: "45",
  };
}
