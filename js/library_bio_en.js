// VALP Library - Biology, English edition. A translation of js/library_bio.js (same chapters, same questions, same order).
// Our own study notes and O/X questions (written for VALP, not copied from any book). In lines, **text** is shown bold.
// When you change the Korean notes, change this file the same way.
window.LIBRARY_BIO_EN = {
  id: 'bio', title: 'Biology', icon: '🧬',
  chapters: [
    {
      no: 1, title: 'The Molecules of Life',
      notes: [
        { h: 'What living things are made of', p: [
          'A living body is mostly **water** (about 70%), followed by **proteins**, lipids, carbohydrates, nucleic acids and minerals.',
          'Carbohydrates, lipids, proteins and nucleic acids have a carbon (C) backbone and are **organic** compounds; water and minerals are **inorganic**.',
          'Small building blocks (monomers) join together into large **polymers**. Joining them releases water (**dehydration synthesis**); breaking them apart by adding water is **hydrolysis**.',
          'Digestion is the **hydrolysis** of large nutrients into small building blocks.'
        ] },
        { h: 'Water', p: [
          'A water molecule is a **polar molecule**: the oxygen side is slightly negative (-) and the hydrogen side slightly positive (+).',
          'Water molecules attract each other through **hydrogen bonds**, which gives water several special properties.',
          'Its **high specific heat** means its temperature changes slowly, which helps keep body temperature steady.',
          'It is a **good solvent** for polar substances, so it carries substances around and is where chemical reactions happen.',
          'Its **high heat of vaporization** means sweat takes a lot of heat away from the body as it evaporates.',
          'The pull between water molecules (**cohesion**) gives water high surface tension and lets water rise in an unbroken column in plant xylem.',
          'Ice is **less dense** than water, so it floats. In winter the water at the bottom of a lake stays liquid and living things survive.'
        ] },
        { h: 'Minerals', p: [
          'Found in the body mostly as **ions**. Only small amounts are needed, but they are essential for building the body and controlling its functions. They are not an energy source.',
          '**Calcium (Ca)**: part of bones and teeth; involved in muscle contraction and blood clotting.',
          '**Iron (Fe)**: part of **hemoglobin** in red blood cells. Too little can cause anemia.',
          '**Magnesium (Mg)**: part of **chlorophyll** in plants.',
          '**Iodine (I)**: part of **thyroxine**, the thyroid hormone.',
          '**Sodium (Na) and potassium (K)**: involved in nerve signals and in controlling the osmotic pressure of body fluids.'
        ] },
        { h: 'Carbohydrates', p: [
          'Elements: **C, H, O**. The main energy source, about 4 kcal per gram.',
          '**Monosaccharides**: glucose, fructose, galactose (6-carbon sugars), ribose, deoxyribose (5-carbon sugars). They cannot be hydrolyzed any further.',
          '**Disaccharides**: maltose (glucose + glucose), sucrose (glucose + fructose), lactose (glucose + galactose).',
          '**Polysaccharides**: starch (storage in plants), glycogen (stored in animal liver and muscle), cellulose (plant cell walls), chitin (insect exoskeletons, fungal cell walls).',
          'Monosaccharides are joined by **glycosidic bonds**.',
          'Monosaccharides, maltose and lactose are **reducing sugars**, but **sucrose is not a reducing sugar.**',
          'Humans have no enzyme that breaks down cellulose, so we cannot digest it, but as **dietary fiber** it helps the intestines move.'
        ] },
        { h: 'Lipids', p: [
          'They hardly dissolve in water but dissolve in organic solvents (such as ether).',
          '**Triglycerides (fats)**: 1 glycerol + 3 fatty acids. About 9 kcal per gram, so they store energy efficiently; they also insulate the body and protect organs.',
          '**Saturated fatty acids** have no double bonds between carbons and are often solid at room temperature (animal fat); **unsaturated fatty acids** have double bonds and are often liquid at room temperature (plant oils).',
          '**Phospholipids**: glycerol + 2 fatty acids + a phosphate group. They have a water-loving (hydrophilic) head and water-fearing (hydrophobic) tails, and are the **main part of cell membranes**.',
          '**Steroids**: a structure of 4 carbon rings. Cholesterol (part of cell membranes), sex hormones, adrenal cortex hormones and others.'
        ] },
        { h: 'Proteins', p: [
          'Elements: **C, H, O, N** (sometimes also S). The building blocks are **amino acids** (20 kinds).',
          'An amino acid has an amino group (-NH₂), a carboxyl group (-COOH), a hydrogen and a **side chain (R)** on a central carbon; the R group decides which amino acid it is.',
          'Amino acids the body cannot make, so they must come from food, are called **essential amino acids**.',
          'Amino acids are joined by **peptide bonds** (dehydration synthesis) into a polypeptide.',
          'Structure: **primary** (order of amino acids) → **secondary** (α-helix, β-sheet) → **tertiary** (3-D shape) → **quaternary** (several polypeptides together, e.g. hemoglobin).',
          'A protein\'s function depends on its **3-D shape**, and the shape depends on the order of its amino acids.',
          'When heat, strong acids or bases ruin the 3-D shape, it is called **denaturation**, and the protein loses its function. Most peptide bonds are not broken, so **the amino acid order (primary structure) stays the same**.',
          'Functions: enzymes, antibodies, hormones (e.g. insulin), transport (hemoglobin), building the body (keratin, collagen).'
        ] },
        { h: 'Nucleic acids', p: [
          'The building block is the **nucleotide** = phosphate + 5-carbon sugar + base.',
          '**DNA**: deoxyribose, bases A, G, C, **T**, a **double helix**, stores genetic information.',
          '**RNA**: ribose, bases A, G, C, **U**, usually a single strand, carries genetic information and helps make proteins.',
          'Purines: A, G (2 rings) / pyrimidines: C, T, U (1 ring).',
          'The two DNA strands pair up as **A–T (2 hydrogen bonds)** and **G–C (3 hydrogen bonds)**. So in DNA the amounts of A and T are equal, and so are G and C.',
          'Nucleotides are joined by **phosphodiester bonds**.'
        ] },
        { h: 'ATP (the energy currency)', p: [
          '**ATP** = adenine + ribose (together called adenosine) + **3 phosphates**.',
          'The bonds between the phosphates store a lot of energy and are called **high-energy phosphate bonds**.',
          'The energy released when ATP breaks down into ADP and phosphate powers life: muscle contraction, making substances, active transport and more.',
          'Energy from cellular respiration is used to join ADP and phosphate back into ATP.'
        ] },
        { h: 'Tests for nutrients', p: [
          '**Starch** + iodine solution → **blue-black**.',
          '**Reducing sugars** (glucose, maltose, etc.) + Benedict\'s solution, heated → **orange-red** precipitate.',
          '**Protein** + biuret solution (5% sodium hydroxide + 1% copper sulfate) → **purple**.',
          '**Fat** + Sudan III solution → **bright red**.',
          'Sucrose is not a reducing sugar, so it does not change color in the Benedict\'s test.'
        ] }
      ],
      ox: [
        { q: 'Protein is the most abundant substance in living things.', a: false, why: 'Water is the most abundant (about 70%); protein comes next.' },
        { q: 'Water and minerals are inorganic substances.', a: true, why: 'Carbohydrates, lipids, proteins and nucleic acids, with a carbon backbone, are organic; water and minerals are inorganic.' },
        { q: 'Water is a polar molecule, and hydrogen bonds form between water molecules.', a: true, why: 'It is polar (oxygen side -, hydrogen side +), so it forms hydrogen bonds with neighbouring molecules.' },
        { q: 'Water has a low specific heat, so body temperature changes easily.', a: false, why: 'Water has a high specific heat, so its temperature changes little, which helps keep body temperature steady.' },
        { q: 'Ice is denser than water, so it sinks.', a: false, why: 'Ice is less dense than water, so it floats.' },
        { q: 'Minerals are used as a main energy source.', a: false, why: 'Minerals are not an energy source; they build the body and control its functions.' },
        { q: 'Iron (Fe) is part of hemoglobin.', a: true, why: 'Without enough iron the body cannot make enough hemoglobin, which can cause anemia.' },
        { q: 'Iodine (I) is part of chlorophyll.', a: false, why: 'Chlorophyll contains magnesium (Mg); iodine is part of thyroxine.' },
        { q: 'Maltose is a disaccharide made of two glucose molecules.', a: true, why: 'Maltose = glucose + glucose. Sucrose is glucose + fructose.' },
        { q: 'Glycogen is the main storage polysaccharide of plants.', a: false, why: 'Glycogen is stored by animals (liver, muscle); plants store starch.' },
        { q: 'Cellulose is the main part of plant cell walls.', a: true, why: 'Cellulose is a polysaccharide of linked glucose that makes up plant cell walls.' },
        { q: 'Ribose and deoxyribose are 6-carbon sugars.', a: false, why: 'Both are 5-carbon sugars. Glucose, fructose and galactose are 6-carbon sugars.' },
        { q: 'Sucrose is a reducing sugar.', a: false, why: 'Sucrose is not a reducing sugar. Monosaccharides, maltose and lactose are.' },
        { q: 'A triglyceride is made of 1 glycerol and 3 fatty acids.', a: true, why: '1 glycerol + 3 fatty acids joined together make a triglyceride.' },
        { q: 'For the same mass, fat releases more energy than carbohydrate.', a: true, why: 'Fat gives about 9 kcal per gram, carbohydrate about 4 kcal.' },
        { q: 'Unsaturated fatty acids have no double bonds between carbons.', a: false, why: 'Saturated fatty acids have no double bonds; unsaturated fatty acids do.' },
        { q: 'A phospholipid has a hydrophobic head and hydrophilic tails.', a: false, why: 'It is the other way round: the phosphate head is hydrophilic and the fatty acid tails are hydrophobic.' },
        { q: 'Cholesterol and sex hormones are steroids.', a: true, why: 'Both are steroids with a structure of 4 carbon rings.' },
        { q: 'The building block of proteins is the nucleotide.', a: false, why: 'The building block of proteins is the amino acid; the nucleotide is the building block of nucleic acids.' },
        { q: 'Amino acids differ by their side chain (R).', a: true, why: 'Amino acids share a common structure with different R groups, giving 20 kinds.' },
        { q: 'Essential amino acids can be made by the body, so we do not need them from food.', a: false, why: 'Essential amino acids cannot be made by the body and must come from food.' },
        { q: 'A water molecule is released when amino acids join.', a: true, why: 'Peptide bonds are formed by dehydration synthesis.' },
        { q: 'When a protein is denatured by heat, the amino acid order (primary structure) stays the same.', a: true, why: 'Denaturation ruins the 3-D shape; most peptide bonds (the primary structure) are not broken.' },
        { q: 'Both DNA and RNA contain thymine (T).', a: false, why: 'T is only in DNA; RNA has uracil (U) instead of T.' },
        { q: 'In DNA, 3 hydrogen bonds form between G and C.', a: true, why: 'A–T forms 2 hydrogen bonds and G–C forms 3.' },
        { q: 'In double-stranded DNA, the amount of adenine (A) always equals the amount of guanine (G).', a: false, why: 'The paired bases are equal: A = T and G = C. A and G can differ.' },
        { q: 'ATP has 3 phosphates.', a: true, why: 'ATP = adenosine (adenine + ribose) + 3 phosphates.' },
        { q: 'Energy is absorbed when ATP breaks down into ADP and phosphate.', a: false, why: 'Energy is released when it breaks down, and that energy powers life.' },
        { q: 'Starch turns blue-black when iodine solution is added.', a: true, why: 'The iodine test is the test for starch.' },
        { q: 'Protein is detected with Benedict\'s solution.', a: false, why: 'Protein is detected with the biuret test (purple). Benedict\'s solution is for reducing sugars.' }
      ]
    },
    {
      no: 2, title: 'Enzymes',
      notes: [
        { h: 'What is an enzyme?', p: [
          'A **biological catalyst** that speeds up chemical reactions in living things; enzymes are mostly **proteins**.',
          'An enzyme **lowers the activation energy** of a reaction, so the reaction goes faster.',
          'An enzyme **does not change the heat of reaction (the energy difference before and after the reaction).**',
          'An enzyme is unchanged after the reaction, so it can be **reused**. That is why a small amount can drive many reactions.',
          'Without enzymes, the reactions life needs would happen far too slowly at body temperature.'
        ] },
        { h: 'Reading an activation energy graph', p: [
          '**Activation energy**: the height of the energy hill a reaction must climb before it happens.',
          'With an enzyme the hill gets **lower**, but the energy levels of the reactants and products **do not change**.',
          'If the products have less energy than the reactants, energy is given off: an **exothermic reaction** (e.g. cellular respiration). If they have more, energy is taken in: an **endothermic reaction** (e.g. photosynthesis).'
        ] },
        { h: 'How enzymes work', p: [
          'The substrate binds to the enzyme\'s **active site** to form an **enzyme–substrate complex**; then the product forms and the enzyme comes free.',
          'An enzyme acts only on the substrate that fits the 3-D shape of its active site: this is **substrate specificity**.',
          'When the substrate binds, the active site changes shape slightly to fit it: this is **induced fit**.',
          'Enzymes are usually named after their substrate with **"-ase"** at the end: maltase (maltose), sucrase (sucrose), lactase (lactose), lipase (lipids).'
        ] },
        { h: 'Cofactors', p: [
          'Some enzymes cannot work with their protein part (the **apoenzyme**) alone and need a **cofactor**.',
          'Apoenzyme + cofactor = **holoenzyme** (the complete enzyme).',
          'Some cofactors are metal ions (Fe²⁺, Mg²⁺, Zn²⁺, etc.); organic cofactors are called **coenzymes**. Most coenzymes are made from **vitamins** (e.g. NAD⁺, FAD).',
          'Without enough vitamins, coenzymes cannot be made and enzymes do not work properly.'
        ] },
        { h: 'What affects the reaction rate', p: [
          '**Temperature**: the rate rises up to the optimum temperature (about 35-40 °C for human enzymes), but too hot and the enzyme protein is **denatured** and the rate drops sharply.',
          'At low temperature the enzyme is not denatured, only less active; warm it up again and its activity returns.',
          '**pH**: each enzyme has its own optimum pH. Pepsin about pH 2 (stomach), amylase about pH 7 (saliva), trypsin about pH 8 (pancreatic juice, small intestine).',
          '**Substrate concentration**: the rate rises with more substrate until every enzyme is bound to substrate (saturation); then it stops rising.',
          '**Enzyme concentration**: with plenty of substrate, the rate rises in proportion to the amount of enzyme.'
        ] },
        { h: 'Inhibitors and control', p: [
          '**Competitive inhibitor**: shaped like the substrate, it competes with the substrate for the **active site**. Raising the substrate concentration weakens its effect, so the maximum rate can still be reached.',
          '**Non-competitive inhibitor**: binds to **another site**, not the active site, and changes the enzyme\'s shape. More substrate does not weaken it, so **the maximum rate goes down.**',
          '**Allosteric enzyme**: a regulator (activator or inhibitor) binds to a site other than the active site and switches the enzyme\'s activity on or off.',
          '**Feedback inhibition**: the final product of a multi-step pathway inhibits an enzyme from an earlier step, so the product is not made in excess.'
        ] },
        { h: 'Kinds of enzymes (by reaction)', p: [
          '**Oxidoreductases**: move electrons or hydrogen between molecules (e.g. dehydrogenase).',
          '**Transferases**: move a functional group to another molecule (e.g. aminotransferase).',
          '**Hydrolases**: break bonds by adding water (e.g. amylase, pepsin, lipase).',
          '**Lyases**: remove a functional group without hydrolysis (e.g. decarboxylase).',
          '**Isomerases**: rearrange a molecule into an isomer.',
          '**Ligases (synthetases)**: use energy from ATP to join two molecules (e.g. DNA ligase).'
        ] },
        { h: 'Digestive enzymes', p: [
          '**Salivary amylase** (mouth): starch → maltose.',
          '**Pepsin** (stomach): protein → polypeptides. It works well in the acid made by the stomach (hydrochloric acid).',
          '**Trypsin** (pancreatic juice → small intestine): polypeptides → smaller peptides.',
          '**Lipase** (pancreatic juice): fat → fatty acids + monoglycerides.',
          '**Maltase** (small intestine): maltose → 2 glucose molecules.',
          'All digestive enzymes are **hydrolases**.'
        ] },
        { h: 'Experiment: catalase', p: [
          '**Catalase** is an enzyme that breaks down hydrogen peroxide (H₂O₂), which harms cells, into **water and oxygen**. Liver and potatoes have a lot of it.',
          'Put a piece of raw liver into hydrogen peroxide and many **oxygen bubbles** form. A glowing splint held over it flares up again (a test for oxygen).',
          'With **boiled liver** almost no bubbles form, because the heat has **denatured** the catalase.',
          'Grinding the liver into small pieces gives the enzyme and substrate more surface to meet, so the reaction is faster.'
        ] },
        { h: 'Enzymes in everyday life', p: [
          '**Detergents**: protein- and fat-digesting enzymes break down stains.',
          '**Meat tenderizers**: protein-digesting enzymes from pineapple, kiwi and papaya soften meat.',
          '**Cheese**: rennet (a milk-clotting enzyme) sets the proteins in milk.',
          '**Sikhye (Korean rice drink)**: amylase in malt breaks the starch in rice down into maltose, which makes it sweet.',
          '**Medical tests**: blood glucose test strips use an enzyme to measure the glucose level in blood.'
        ] }
      ],
      ox: [
        { q: 'An enzyme speeds up a reaction by lowering its activation energy.', a: true, why: 'Lowering the activation energy is the key thing an enzyme does.' },
        { q: 'An enzyme reduces the heat of reaction.', a: false, why: 'An enzyme does not change the heat of reaction (the energy difference between reactants and products).' },
        { q: 'An enzyme is used up in the reaction, so it must keep being made again.', a: false, why: 'An enzyme is unchanged after the reaction and can be used again.' },
        { q: 'Enzymes are mainly made of protein.', a: true, why: 'Most enzymes are made of protein.' },
        { q: 'A reaction whose products have less energy than its reactants is exothermic.', a: true, why: 'It gives off the energy difference, so it is exothermic.' },
        { q: 'With an enzyme, the energy levels of the reactants and products are lowered too.', a: false, why: 'An enzyme only lowers the activation energy (the hill); the energy of reactants and products stays the same.' },
        { q: 'One kind of enzyme acts only on the particular substrate that fits its active site.', a: true, why: 'This is called substrate specificity.' },
        { q: 'Maltase is the enzyme that breaks down maltose.', a: true, why: 'Enzyme name = substrate name + -ase. Maltose → maltase.' },
        { q: 'An apoenzyme joined with a cofactor is called a holoenzyme.', a: true, why: 'Apoenzyme + cofactor = holoenzyme.' },
        { q: 'A coenzyme is a cofactor made of a metal ion.', a: false, why: 'A coenzyme is an organic cofactor (mostly made from vitamins). Metal ions are not coenzymes.' },
        { q: 'The higher the temperature, the faster an enzyme reaction keeps getting.', a: false, why: 'Above the optimum temperature the enzyme protein is denatured and the rate drops sharply.' },
        { q: 'An enzyme slowed down by low temperature does not recover its activity when warmed up again.', a: false, why: 'Low temperature does not denature it, so its activity returns when it is warmed up.' },
        { q: 'Pepsin works best in the acidic stomach.', a: true, why: 'Pepsin\'s optimum pH is about 2.' },
        { q: 'The optimum pH of trypsin is about 2.', a: false, why: 'Trypsin works best in the slightly basic small intestine (about pH 8).' },
        { q: 'With a fixed amount of enzyme, raising the substrate concentration makes the rate rise without limit.', a: false, why: 'Once every enzyme is bound to substrate (saturation), the rate stops rising.' },
        { q: 'A competitive inhibitor binds to the enzyme\'s active site.', a: true, why: 'Shaped like the substrate, it competes with it for the active site.' },
        { q: 'With a competitive inhibitor, raising the substrate concentration enough weakens the inhibition.', a: true, why: 'With more substrate, it wins the active site more often and the rate gets close to the maximum.' },
        { q: 'With a non-competitive inhibitor, raising the substrate concentration lets the reaction reach its original maximum rate.', a: false, why: 'A non-competitive inhibitor binds elsewhere and changes the enzyme, so the maximum rate goes down.' },
        { q: 'Feedback inhibition is control in which the final product inhibits an enzyme from an earlier step.', a: true, why: 'It stops the product from being made in excess.' },
        { q: 'Amylase, pepsin and lipase are hydrolases.', a: true, why: 'All of them break nutrients down by adding water to break bonds.' },
        { q: 'DNA ligase is a hydrolase.', a: false, why: 'DNA ligase is a ligase (synthetase) that uses ATP to join two molecules.' },
        { q: 'Lipase breaks fat down into fatty acids and monoglycerides.', a: true, why: 'Lipase in pancreatic juice breaks down fat.' },
        { q: 'Salivary amylase breaks down protein.', a: false, why: 'Salivary amylase breaks starch into maltose. Pepsin and trypsin break down protein.' },
        { q: 'Raw liver put into hydrogen peroxide produces oxygen bubbles.', a: true, why: 'Catalase in the liver breaks hydrogen peroxide down into water and oxygen.' },
        { q: 'Boiled liver in hydrogen peroxide makes as many bubbles as raw liver.', a: false, why: 'Boiling denatures the catalase, so almost no bubbles form.' },
        { q: 'Sikhye is sweet because amylase in malt breaks starch down into maltose.', a: true, why: 'Amylase breaks the starch in the rice down into maltose.' }
      ]
    },
    {
      no: 3, title: 'Cell Membranes and Transport',
      notes: [
        { h: 'Structure of the cell membrane', p: [
          'The cell membrane is a **phospholipid bilayer** with many **membrane proteins** set into it.',
          'The **hydrophilic heads** of the phospholipids face outward (toward water) and the **hydrophobic tails** face each other inside.',
          '**Fluid mosaic model**: phospholipids and proteins are not fixed; they can move sideways (fluid), and the proteins are set in like a mosaic.',
          'Membrane proteins: **integral proteins** that go through the membrane and **peripheral proteins** attached to its surface.',
          '**Cholesterol** in animal cell membranes keeps the membrane\'s fluidity just right.',
          '**Glycoproteins and glycolipids** on the outside help cells recognize each other (**cell recognition**).',
          'The membrane lets some substances through and not others: it is **selectively permeable**.'
        ] },
        { h: 'What membrane proteins do', p: [
          '**Transport**: act as channels or carriers that let substances through.',
          '**Receptors**: bind signal molecules such as hormones and pass the signal into the cell.',
          '**Enzymes**: catalyze reactions that happen at the membrane.',
          '**Cell recognition**: glycoproteins work as the cell\'s "name tag" (e.g. immune cells tell self from non-self).',
          '**Cell junctions**: hold neighbouring cells together.'
        ] },
        { h: 'What passes through the membrane easily', p: [
          'The inside of the phospholipid bilayer is hydrophobic, so **small non-polar molecules** (O₂, CO₂) and **fat-soluble substances** pass through easily.',
          '**Ions** (Na⁺, K⁺, etc.) are charged, and glucose and amino acids are large and polar, so they have trouble crossing the bilayer directly. They need help from **membrane proteins**.'
        ] },
        { h: 'Passive transport (no energy, high concentration → low)', p: [
          '**Simple diffusion**: straight through the phospholipid bilayer. Small molecules such as oxygen (O₂) and carbon dioxide (CO₂), and fat-soluble substances.',
          'Example: the exchange of oxygen and carbon dioxide between the air sacs of the lungs and the capillaries.',
          '**Facilitated diffusion**: through with the help of **channel proteins** or **carrier proteins**. Glucose, amino acids, ions and others.',
          'There is a limit to the number of carriers, so facilitated diffusion stops speeding up past a certain point even if the concentration difference grows (**saturation**).',
          'Water moves quickly through **channel proteins** called aquaporins.',
          'Diffusion is **faster** with a bigger concentration difference, a higher temperature and smaller molecules. When the concentrations become equal, net movement stops.'
        ] },
        { h: 'Osmosis', p: [
          'The movement of **water from the side with less solute to the side with more solute** across a selectively permeable membrane.',
          '**Hypotonic solution** (more dilute than the cell): water moves in → animal cells swell and burst (red blood cells: **hemolysis**); plant cells do not burst thanks to the cell wall and build up **turgor pressure**.',
          '**Isotonic solution**: water keeps moving in and out, but **the same amount goes each way**, so the volume does not change.',
          '**Hypertonic solution** (more concentrated than the cell): water moves out → animal cells shrivel; in plant cells the membrane pulls away from the cell wall (**plasmolysis**).',
          'Put a plasmolyzed plant cell back into a hypotonic solution and it returns to normal (**deplasmolysis**).',
          'Turgor pressure keeps plant stems and leaves upright. Without enough water, turgor pressure drops and the plant **wilts**.'
        ] },
        { h: 'Experiment: potato pieces and osmosis', p: [
          'Soak potato pieces of the same size in **distilled water** and in **strong sugar (or salt) water**, then compare their masses.',
          'In distilled water (hypotonic) water moves in, so the potato piece **gains mass** and gets firm.',
          'In strong sugar water (hypertonic) water moves out, so it **loses mass** and gets soft.',
          'The concentration at which the mass does not change is **isotonic** to the potato cells.',
          'Everyday example: cabbage salted for kimchi loses water and goes limp.'
        ] },
        { h: 'Active transport (uses energy, low → high)', p: [
          'Carrier proteins use **ATP energy** to move substances **against the concentration gradient**.',
          '**Na⁺–K⁺ pump**: uses 1 ATP to move **3 Na⁺ out of the cell** and **2 K⁺ into the cell**.',
          'So the K⁺ concentration stays high inside the cell and the Na⁺ concentration stays high outside.',
          'If cellular respiration is blocked and no ATP is made, active transport stops too.',
          'Examples: keeping ion levels in nerve cells, nutrient absorption by the villi of the small intestine, reabsorption in kidney tubules, mineral uptake by root hairs.'
        ] },
        { h: 'Endocytosis and exocytosis (large substances)', p: [
          'Large substances are wrapped in membrane to form vesicles and moved that way. This also **needs energy (ATP)**.',
          '**Endocytosis**: the membrane wraps a substance and brings it in. Solid lumps: **phagocytosis** (e.g. white blood cells swallowing bacteria); liquids: **pinocytosis**; only particular substances caught by receptors: **receptor-mediated endocytosis**.',
          '**Exocytosis**: a vesicle fuses with the membrane and releases its contents outside (e.g. pancreatic cells releasing digestive enzymes, hormones, neurotransmitters).',
          'In exocytosis the vesicle\'s membrane joins the cell membrane, so the cell membrane gets bigger.'
        ] },
        { h: 'Comparison at a glance', p: [
          '**Simple diffusion**: energy ✕ · membrane protein ✕ · high → low concentration.',
          '**Facilitated diffusion**: energy ✕ · membrane protein ○ · high → low concentration · can saturate.',
          '**Active transport**: energy ○ (ATP) · membrane protein ○ · can go low → high concentration.',
          '**Endocytosis / exocytosis**: energy ○ · uses vesicles · large substances.',
          '**Osmosis**: movement of water · toward the side with less water (the more concentrated solute).'
        ] }
      ],
      ox: [
        { q: 'The cell membrane is made of a phospholipid bilayer and membrane proteins.', a: true, why: 'Many proteins are set into a phospholipid bilayer.' },
        { q: 'In the phospholipid bilayer, the hydrophobic tails face the water outside.', a: false, why: 'The hydrophilic heads face the water (outside); the hydrophobic tails face each other inside.' },
        { q: 'In the fluid mosaic model, membrane proteins are completely fixed in place.', a: false, why: 'Phospholipids and proteins can move sideways within the membrane (fluidity).' },
        { q: 'Glycoproteins on the outside of the membrane are involved in cell recognition.', a: true, why: 'Glycoproteins and glycolipids act as markers that let cells recognize each other.' },
        { q: 'A membrane protein that binds a hormone and passes its signal into the cell is called a receptor.', a: true, why: 'Receptor proteins bind signal molecules and pass the signal on.' },
        { q: 'Ions are charged, so they pass easily straight through the phospholipid bilayer.', a: false, why: 'Charged ions have trouble crossing the hydrophobic inside of the membrane, so they need membrane proteins.' },
        { q: 'Oxygen and carbon dioxide cross the membrane mainly by simple diffusion.', a: true, why: 'Small non-polar molecules pass straight through the phospholipid bilayer.' },
        { q: 'Facilitated diffusion uses ATP energy.', a: false, why: 'Facilitated diffusion is passive transport: it uses no energy, only the help of proteins.' },
        { q: 'Once its carriers are saturated, facilitated diffusion does not speed up even if the concentration difference grows.', a: true, why: 'Because there is a limit to the number of carrier proteins.' },
        { q: 'Diffusion is faster at higher temperatures.', a: true, why: 'Molecules move more at higher temperatures, so diffusion is faster.' },
        { q: 'In osmosis, water moves from the side with less solute to the side with more solute.', a: true, why: 'Water moves from the side with relatively more water (dilute) to the concentrated side.' },
        { q: 'Red blood cells put into a hypotonic solution lose water and shrivel.', a: false, why: 'In a hypotonic solution water moves in and they swell and burst (hemolysis). Shriveling happens in a hypertonic solution.' },
        { q: 'Plasmolysis can happen when a plant cell is put into a hypertonic solution.', a: true, why: 'Water moves out and the membrane pulls away from the cell wall.' },
        { q: 'A plant cell does not burst in a hypotonic solution because of its cell wall.', a: true, why: 'The cell wall holds firm, so the cell does not burst and builds turgor pressure.' },
        { q: 'A plasmolyzed plant cell put into a hypotonic solution goes through deplasmolysis.', a: true, why: 'Water comes back in and the membrane moves back against the cell wall.' },
        { q: 'In an isotonic solution, water molecules stop moving completely.', a: false, why: 'Water keeps moving in and out; the same amount goes each way, so only the volume stays the same.' },
        { q: 'A potato piece soaked in distilled water loses mass.', a: false, why: 'Distilled water is hypotonic, so water moves in and the mass goes up.' },
        { q: 'Salted cabbage goes limp because of osmosis.', a: true, why: 'Strong salt water (hypertonic) draws the water out of the cabbage cells.' },
        { q: 'Active transport can move substances from low concentration to high concentration.', a: true, why: 'It uses ATP energy to move substances against the concentration gradient.' },
        { q: 'The Na⁺–K⁺ pump moves 2 Na⁺ out of the cell and 3 K⁺ into the cell.', a: false, why: 'It is the other way round: 3 Na⁺ out and 2 K⁺ in.' },
        { q: 'Because of the Na⁺–K⁺ pump, the K⁺ concentration is higher inside the cell than outside.', a: true, why: 'The pump keeps bringing K⁺ into the cell.' },
        { q: 'Active transport carries on as normal even if cellular respiration is blocked.', a: false, why: 'If cellular respiration is blocked, no ATP is made and active transport stops.' },
        { q: 'A white blood cell swallowing bacteria is pinocytosis.', a: false, why: 'Swallowing solid lumps is phagocytosis. Pinocytosis takes in liquid.' },
        { q: 'Pancreatic cells releasing digestive enzymes is an example of exocytosis.', a: true, why: 'Vesicles holding the enzymes fuse with the membrane and release them outside.' },
        { q: 'Endocytosis and exocytosis do not need energy.', a: false, why: 'Making and moving vesicles needs ATP energy.' },
        { q: 'Simple diffusion and facilitated diffusion both go from high to low concentration.', a: true, why: 'Both are passive transport that uses no energy.' }
      ]
    }
  ]
};
