import { useState } from "react";

type Category = "classiques" | "speciaux" | "panini" | "chauds" | "wraps" | "salades" | "pates" | "croque" | "petitdej" | "gouter" | "boissons" | "sauces" | "supplements";

const categories: { key: Category; label: string }[] = [
  { key: "classiques", label: "Classiques" },
  { key: "speciaux", label: "Spéciaux" },
  { key: "panini", label: "Panini" },
  { key: "chauds", label: "Sandwichs chauds" },
  { key: "wraps", label: "Wraps" },
  { key: "salades", label: "Salades" },
  { key: "pates", label: "Pâtes" },
  { key: "croque", label: "Croque maison" },
  { key: "petitdej", label: "Petit déj" },
  { key: "gouter", label: "Goûter" },
  { key: "boissons", label: "Boissons" },
  { key: "sauces", label: "Sauces" },
  { key: "supplements", label: "Suppléments" },
];

const i = (name: string, price: string, desc = "") => ({ name, desc, price });

const menuItems: Record<Category, { name: string; desc: string; price: string }[]> = {
  classiques: [
    i("Américain", "4,30 €"), i("Jambon", "4,30 €"), i("Gouda", "4,30 €"),
    i("Salade de crabe", "4,30 €"), i("Salade de viande", "4,30 €"), i("Salade de crevette", "4,80 €"),
    i("Salade de pita", "4,30 €"), i("Thon mayo", "4,30 €"), i("Thon piquant", "4,30 €"),
    i("Thon cocktail", "4,30 €"), i("Poulet mayo", "4,30 €"), i("Poulet samouraï", "4,30 €"),
    i("Poulet curry", "4,30 €"), i("Poulet andalouse", "4,30 €"), i("Boulette", "4,50 €"),
    i("Émincés de poulet", "4,50 €"), i("Scampis ail", "4,80 €"),
  ],
  speciaux: [
    i("Le Kebab", "4,80 €", "Kebab, sauce au choix, crudités"),
    i("Le Burger", "4,80 €", "Burger, oignons frits, sauce au choix, crudités"),
    i("L'Hawaïen", "4,60 €", "Jambon, fromage, ananas, crudités, sauce au choix"),
    i("Le Végé", "4,30 €", "Pesto, salade, maïs, tomates, concombre, carotte"),
    i("L'Oasis Thon", "4,60 €", "Thon, pêche, crudités"),
    i("Le Chori-Parme", "4,60 €", "Chorizo, copeaux de parmesan, crudités"),
    i("Le Dagobert", "4,60 €", "Jambon, gouda, mayo, œufs, crudités"),
    i("Le Lyonnais", "4,60 €", "Rosette, copeaux de parmesan, crudités"),
    i("Le Chèvre miel", "4,80 €", "Chèvre, lardons, miel, crudités"),
    i("Le Grecque", "4,80 €", "Jambon de parme, feta, olives, tomates séchées"),
    i("Le Poulet Poivré", "4,80 €", "Émincés de poulet, gouda, sauce au poivre, oignons frits"),
    i("Le Vert Miel", "4,80 €", "Brie, pomme, noix, salade, miel"),
    i("Pain de viande", "4,80 €", "Pain de viande, sauce au choix, crudités"),
    i("Le Phila'Fish", "5,10 €", "Saumon, Philadelphia, oignon rouge, concombre, salade"),
    i("Le Big Américain", "5,10 €", "Jambon, fromage, américain, crudités"),
    i("Le Bif Gourmet", "5,10 €", "Rosbif, salade, béarnaise"),
    i("L'Italien", "5,10 €", "Jambon de parme, parmesan, pesto, tomates séchées, huile d'olive"),
  ],
  panini: [
    i("Le Chèvre miel", "5,70 €", "Chèvre, miel, lardon, noix"),
    i("L'Hawaï", "5,70 €", "Jambon, ananas, mozzarella"),
    i("Le Dolce Vita", "5,70 €", "Jambon de parme, mozzarella, tomates séchées"),
    i("Le Poulet gourmand", "5,70 €", "Émincés de poulet, lardon, mozzarella, oignon frit"),
    i("Le Burger gourmand", "5,70 €", "Burger, emmental, oignon frit, sauce au choix"),
    i("Le Crousti Boulette", "5,70 €", "Boulette, emmental, oignon frit, sauce au choix"),
    i("Le 3 fromages", "5,70 €", "Emmental, fromage raclette, fromage de chèvre"),
    i("Le Mexicanos gourmand", "5,70 €", "Mexicanos, emmental, oignon frit, sauce au choix"),
    i("Le Savoyard", "5,70 €", "Fromage raclette, jambon, champignon"),
    i("Le Kebab", "5,70 €", "Kebab, mozzarella, oignon rouge, sauce au choix"),
    i("Le Jambon-Fromage", "5,70 €", "Jambon, gouda, sauce au choix"),
  ],
  chauds: [
    i("Le Pesto Chicken", "5,50 €", "Émincés de poulet, pesto, mozzarella, tomates, origan"),
    i("Le Truffe & Bœuf", "5,60 €", "Rosbif, raclette, champignons, mayonnaise truffe"),
    i("Le Rustique", "5,50 €", "Pain de viande, gouda, oignons frits, sauce au choix"),
    i("Le Chicken Cheddar", "5,50 €", "Émincés de poulet, cheddar, oignons rouges, bicky orange"),
  ],
  wraps: [
    i("Poulet poivré", "7,00 €", "Émincés de poulet, gouda, sauce au poivre, oignons frits, salade"),
    i("Végétarien", "7,00 €", "Pesto, carottes, concombre, maïs, tomates, salade"),
    i("Thon pêche", "7,00 €", "Thon, pêches, salade"),
    i("Italien", "7,00 €", "Pesto, jambon de parme, copeaux de parmesan, tomates séchées, salade"),
    i("Saumon Philadelphia", "7,00 €", "Philadelphia, saumon, oignons rouges, concombre, salade"),
  ],
  salades: [
    i("La Pêche mer", "9,00 €", "Pêche, thon"),
    i("La Pomme d'Or", "9,00 €", "Brie, pomme, noix, œufs, miel"),
    i("La Chèvre d'Or", "9,00 €", "Chèvre, pomme, lardons, noix, œufs, miel"),
    i("La Boulette", "9,00 €", "Tranches de boulette"),
    i("L'Usa", "9,00 €", "Américain préparé, oignons, cornichons"),
    i("L'Italienne", "10,00 €", "Rosette, olives, copeaux de parmesan, tomates séchées, pesto"),
    i("La Saumon", "10,00 €", "Saumon, avocat, oignons rouges"),
    i("La Burrata", "10,00 €", "Burrata, jambon de parme, olives, tomates séchées"),
    i("La Grecque", "10,00 €", "Feta, olives"),
  ],
  pates: [
    i("Bolognaise", "7,50 €", "Parmesan-gruyère compris"),
    i("Carbonara", "7,50 €", "Parmesan-gruyère compris"),
    i("4 fromages", "7,50 €", "Parmesan-gruyère compris"),
  ],
  croque: [i("Le Classique", "4,00 €", "Jambon, emmental, mozzarella")],
  petitdej: [
    i("Pain au chocolat, croissant", "1,30 €"), i("Sandwich au Nutella", "2,80 €"),
    i("Panini Nutella", "3,80 €"), i("Chausson aux pommes", "2,50 €"),
  ],
  gouter: [
    i("Donuts", "2,00 €"), i("Donuts fourrés", "2,30 €"), i("Gaufres", "2,30 €"),
    i("Gaufres Nutella", "2,60 €"), i("Saucisse piquante-sèche", "2,40 €"), i("Pain saucisse", "2,80 €"),
    i("Boulettes", "2,40 €"), i("Muffins", "2,90 €"),
  ],
  boissons: [
    i("Canette", "2,00 €"), i("Bouteille", "2,50 €"), i("Bière", "2,20 €"), i("Énergisant", "3,00 €"),
  ],
  sauces: ["Mayonnaise", "Ketchup", "Ketchup-curry", "Poivre", "Bicky", "Barbecue", "Andalouse", "Béarnaise", "Américaine", "Cocktail", "Brasil", "Algérienne", "Pita ail", "Thaïlandaise", "Hamburger", "Tartare", "Barbecue grill", "Hannibal", "Martino", "Joppie"].map((n) => i(n, "")),
  supplements: [
    i("Baguette fitness", "+0,40 €"), i("Faluche", "+0,80 €"), i("Charcuterie-fromage", "+0,80 €"),
    i("Saumon-jambon de parme", "+1,00 €"), i("Autres accompagnements, œufs", "+0,30 €"),
  ],
};

const MenuSection = () => {
  const [active, setActive] = useState<Category>("classiques");

  return (
    <section id="menu" className="py-20 lg:py-28 bg-card">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Notre carte</span>
          <h2 className="text-3xl lg:text-5xl font-bold mt-3 mb-2 text-foreground">Le Menu</h2>
          <p className="text-muted-foreground text-sm mb-1">Sandwichs disponibles en baguette blanche, baguette fitness ou faluche</p>
          <p className="text-muted-foreground text-sm">Salades sur une base de salade, tomate, carottes, concombre, maïs et œufs</p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                active === c.key
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary text-secondary-foreground hover:text-foreground border border-border"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Menu items */}
        {active === "sauces" ? (
          <div className="max-w-3xl mx-auto bg-background rounded-xl p-8 border border-border">
            <h3 className="font-display text-xl font-bold text-primary mb-4 text-center">Nos sauces</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {menuItems.sauces.map((item) => (
                <span key={item.name} className="bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium">
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
            {menuItems[active].map((item) => (
              <div key={item.name} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] bg-background rounded-xl p-5 border border-border hover:border-primary/40 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h3 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</h3>
                  {item.price && <span className="text-primary font-bold text-base whitespace-nowrap">{item.price}</span>}
                </div>
                {item.desc && <p className="text-muted-foreground text-sm">{item.desc}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Deliveroo order CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Envie d'être livré ? Commandez en ligne :</p>
          <a
            href="https://deliveroo.be/fr/menu/ghent/tournai-west/le-repere-froyennes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-display font-bold uppercase tracking-wide px-8 py-4 rounded-full hover:opacity-90 transition-opacity shadow-lg"
          >
            Commander sur Deliveroo
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
