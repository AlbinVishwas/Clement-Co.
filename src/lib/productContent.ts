/**
 * Luxury Product Content
 * 
 * Editorial-quality origin stories and design inspiration for each timepiece.
 * Each narrative is crafted to reflect the brand's heritage, craftsmanship,
 * and the unique character of each watch.
 */

export interface ProductContent {
    description: string;
    originStory: string[];
    designInspiration: string[];
}

/**
 * Luxury product narratives - editorial content for each timepiece
 */
export const PRODUCT_CONTENT: Record<string, ProductContent> = {
    'astralis-celestium': {
        description: 'A celestial masterpiece reflecting the infinite cosmos.',
        originStory: [
            'Inspired by the eternal dance of celestial bodies, the Astralis Celestium was conceived during an evening spent beneath the star-filled skies of the Swiss Alps. Our master watchmaker, observing the precise choreography of constellations, sought to capture this cosmic rhythm within a timepiece.',
            'Over three hundred hours of meticulous hand-finishing bring this vision to life. Each component is polished to a mirror finish, reflecting light as stars reflect the sun. The dial texture, reminiscent of stardust scattered across velvet night, is achieved through a proprietary technique that requires the patience and skill of our most experienced artisans.',
            'This timepiece does not merely tell time—it captures a moment of cosmic contemplation, frozen in titanium and sapphire.'
        ],
        designInspiration: [
            'The Astralis Celestium draws its aesthetic from the geometric precision of astronomical observations. The case shape echoes the curvature of telescope lenses, while the dial markers are positioned to mirror the positions of key constellations visible from the Jura Mountains.',
            'Titanium was chosen not only for its strength and lightness but for its cosmic significance—it is the same element found in meteorites that have journeyed through space. The blue accents on the dial evoke the deep indigo of twilight, that liminal moment when day meets night.',
            'Every detail serves the larger narrative: a timepiece that connects the wearer to the vastness above, reminding us that we are part of something greater.'
        ],
    },
    'astralis-noctura': {
        description: 'Embracing the profound silence of midnight.',
        originStory: [
            'The Astralis Noctura was born from the desire to capture not light, but its absence. While most luxury watches celebrate brilliance and visibility, this timepiece honors the elegance of darkness, the quiet confidence that needs no illumination.',
            'Forged in black DLC-coated titanium, the Noctura required a complete reimagining of traditional finishing techniques. Our artisans developed new methods to create depth and texture in near-black surfaces, ensuring that even in shadow, the watch reveals intricate details upon closer inspection.',
            'The name itself—Noctura, from the Latin for night—reflects its character: sophisticated, mysterious, and endlessly refined. It speaks to those who understand that true luxury is often found in restraint rather than ostentation.'
        ],
        designInspiration: [
            'The design philosophy centers on negative space and contrast. Where traditional watches use light to define forms, the Noctura uses shadow. The dial features minimal markers that seem to emerge from darkness, creating an almost meditative quality.',
            'The black DLC coating is not merely aesthetic—it provides exceptional durability while creating a matte finish that absorbs light rather than reflecting it. This creates a watch that is simultaneously bold and understated, visible yet reserved.',
            'This is a timepiece for those who move through the world with quiet authority, who understand that the most powerful statements are often whispered.'
        ],
    },
    'clement-aurelius': {
        description: 'A tribute to the golden age of horological excellence.',
        originStory: [
            'Named after the philosopher-emperor Marcus Aurelius, the Clement Aurelius embodies the Stoic principles of discipline, excellence, and timeless wisdom. It represents a return to the foundational values of watchmaking, where every component is considered, every detail intentional.',
            'Crafted in 18-karat gold, this timepiece required over four hundred hours of hand-finishing. The case is entirely hand-polished, with each chamfer executed by master artisans using techniques passed down through generations. The movement, visible through the exhibition case back, is finished to the same standard as the exterior—a philosophy that true beauty requires no hidden corners.',
            'The Aurelius is not created for those seeking novelty, but for collectors who value permanence. It is a watch that will be passed down, each generation adding its own stories to its legacy.'
        ],
        designInspiration: [
            'The design draws inspiration from classical architecture, specifically the proportions found in Greek temples and Roman forums. The case shape follows the golden ratio, creating visual harmony that has been recognized as pleasing for millennia.',
            'The warm tone of 18-karat gold was chosen specifically for its historical significance in luxury timepieces. It ages gracefully, developing a patina that tells the story of years of wear. The dial features Roman numerals—a nod to the watch\'s namesake—executed in a font inspired by classical inscriptions.',
            'Every element speaks to permanence and tradition, yet the watch feels entirely contemporary. It proves that true luxury is timeless, transcending trends and fashions.'
        ],
    },
    'clement-imperium': {
        description: 'Commanding presence with imperial dignity.',
        originStory: [
            'The Clement Imperium represents the pinnacle of accessible luxury—a timepiece that commands respect without demanding attention. It was designed as the cornerstone of the Clement collection, embodying the brand\'s core values of precision, durability, and understated elegance.',
            'Forged in surgical-grade steel, the Imperium undergoes a proprietary hardening process that increases its resistance to daily wear while maintaining the ability to accept a mirror polish. This duality—strength and refinement—defines the watch\'s character.',
            'Over two hundred hours of finishing ensure that every surface, whether visible or hidden, meets our exacting standards. The automatic movement, visible through the sapphire case back, is decorated with Geneva stripes and perlage, traditional techniques that honor the history of Swiss watchmaking.'
        ],
        designInspiration: [
            'The Imperium\'s design language is inspired by the clean lines of mid-century modern architecture and industrial design. The case features strong, geometric forms that convey stability and permanence, while the dial layout prioritizes legibility without sacrificing elegance.',
            'Steel was chosen as the primary material for its versatility—it can be polished to a high shine or brushed to a matte finish, allowing the watch to adapt to different contexts. The blue accents on the dial provide just enough color to create visual interest without overwhelming the composition.',
            'This is a watch designed for daily wear by those who appreciate quality but value discretion. It is a companion for life\'s important moments, whether in the boardroom or at dinner.'
        ],
    },
    'clement-imperium-tourbillon': {
        description: 'The ultimate expression of mechanical artistry.',
        originStory: [
            'The Tourbillon represents the highest level of horological complication, originally invented to counter the effects of gravity on a watch\'s accuracy. In the Clement Imperium Tourbillon, this complex mechanism is elevated to an art form, visible through an opening in the dial that reveals the rotating cage in constant motion.',
            'This is our most exclusive timepiece, with each example requiring over six hundred hours of hand-assembly. The tourbillon cage itself, containing the balance wheel and escapement, is crafted from titanium and weighs less than a gram. Every component within it is hand-finished and adjusted by our most experienced watchmakers.',
            'Cased in platinum, the heaviest and most precious of metals, the Tourbillon balances technical complexity with aesthetic restraint. It is a watch for connoisseurs who understand that true luxury lies not in what is added, but in what is perfected.'
        ],
        designInspiration: [
            'The dial design prioritizes the tourbillon itself, allowing it to serve as both functional element and focal point. The opening is positioned at six o\'clock, creating visual balance while ensuring the mechanism remains clearly visible. The rest of the dial is intentionally minimal, allowing the tourbillon to command attention.',
            'Platinum was chosen not only for its value but for its density and cool tone. The metal develops a distinctive patina over time, creating a unique relationship between the watch and its owner. The frosted finish on certain surfaces creates subtle textural variation that adds depth to the composition.',
            'This timepiece represents the convergence of art and science, where complex mechanics serve aesthetic purpose. It is a statement piece for those who appreciate the rarefied world of haute horlogerie.'
        ],
    },
    'clement-sovereign': {
        description: 'Ruling with understated elegance.',
        originStory: [
            'The Clement Sovereign takes its name from the concept of sovereign authority—power that is absolute yet exercised with restraint. This duality defines the watch: it is simultaneously bold and refined, confident yet understated.',
            'Crafted in rose gold, the Sovereign features a case that has been entirely hand-polished, with each curve and angle finished to perfection. The warm tone of the gold creates a sense of approachable luxury, while the precision of the finishing ensures it never feels casual.',
            'The dial features an intricate guilloché pattern, created using a traditional rose engine lathe. This technique, which dates back centuries, requires immense skill and patience. Each pattern is unique, with subtle variations that ensure no two dials are exactly alike.'
        ],
        designInspiration: [
            'Rose gold was selected for its warmth and versatility—it complements both warm and cool skin tones and pairs beautifully with a range of materials. The dial\'s guilloché pattern draws inspiration from classical decorative arts, specifically the ornate details found in Baroque architecture.',
            'The overall aesthetic balances opulence with restraint. The gold case provides richness, while the restrained dial layout prevents visual overload. The blue hands, a signature element, provide contrast and improve legibility while adding a touch of sophistication.',
            'This is a timepiece designed for those who understand that true authority comes from confidence, not loudness. It is elegant enough for formal occasions yet robust enough for daily wear.'
        ],
    },
    'legacy-chronograph': {
        description: 'Measuring moments that become history.',
        originStory: [
            'The Legacy Chronograph honors the rich tradition of timing instruments, from the marine chronometers that enabled navigation to the stopwatches used in sporting events that defined eras. This timepiece connects the wearer to this storied history while incorporating modern precision.',
            'The chronograph complication, allowing the measurement of elapsed time, requires additional complexity within the movement. Each pusher is carefully calibrated to ensure smooth, precise activation. The sub-dials are positioned using the golden ratio, creating visual harmony even during active timing.',
            'Forged in steel with careful attention to both function and form, the Legacy Chronograph represents over two hundred and fifty hours of development and finishing. It is a tool watch elevated to luxury status, built to last generations.'
        ],
        designInspiration: [
            'The design draws inspiration from vintage racing chronographs and pilot\'s watches, combining the legibility requirements of tool watches with the aesthetic refinement of luxury timepieces. The tachymeter scale on the bezel allows for speed calculations, a nod to the watch\'s sporting heritage.',
            'The dial layout prioritizes clarity, with large, luminescent markers ensuring readability in all conditions. The chronograph sub-dials are carefully proportioned to balance functionality with aesthetic appeal. The overall color scheme—black, white, and subtle accent colors—ensures high contrast and legibility.',
            'This timepiece appeals to those who value both history and performance, who understand that the best tools are also beautiful. It is equally at home timing a sporting event or simply measuring the passage of days.'
        ],
    },
    'regent-estoria': {
        description: 'A story told in every tick.',
        originStory: [
            'The Regent Estoria derives its name from the concept of narrative—each watch tells a story through its design, its materials, and its craftsmanship. This timepiece was conceived as an accessible entry into the Clement & Co. world, without compromising on quality or aesthetic sophistication.',
            'Every component, from the smallest screw to the case itself, is finished to luxury standards. The dial features a subtle texture that catches light differently throughout the day, creating a dynamic quality that rewards close observation.',
            'The Estoria represents our philosophy that luxury should be approachable, that beauty should be accessible. It is a timepiece that welcomes new collectors into the world of fine watchmaking while maintaining the standards our brand is known for.'
        ],
        designInspiration: [
            'The design draws from Art Deco influences, specifically the geometric patterns and streamlined forms popularized in the 1920s and 1930s. The case shape features subtle curves that soften its profile, while the dial layout emphasizes clarity and balance.',
            'Steel provides the foundation, chosen for its versatility and durability. The dial texture, achieved through a proprietary technique, adds visual interest without overwhelming the composition. Blue accents provide subtle color that enhances rather than distracts.',
            'This is a watch designed for everyday elegance, for those who appreciate quality but value understatement. It is a companion for life\'s journey, marking both ordinary moments and milestones.'
        ],
    },
    'regent-marquise': {
        description: 'Noble bearing and refined aesthetics.',
        originStory: [
            'The Regent Marquise takes its name from the historical title of nobility, reflecting its character as a timepiece of distinguished lineage. Crafted in white gold, it represents the pinnacle of the Regent collection, combining classical elegance with contemporary precision.',
            'White gold, with its cool, platinum-like appearance, provides the perfect canvas for the Marquise\'s refined design. The case is entirely hand-polished, creating surfaces that reflect light with mirror-like precision. The bezel, subtly angled, catches and directs light in a way that highlights the watch\'s form.',
            'The dial features a sunburst finish, achieved through careful brushing techniques that create a radial pattern emanating from the center. This effect, combined with the applied hour markers, creates depth and sophistication. Every detail has been considered, from the shape of the hands to the font of the numerals.'
        ],
        designInspiration: [
            'The design language draws from classical jewelry, specifically the elegant proportions and refined details found in Art Nouveau and early 20th-century design. The case shape features organic curves that flow into one another, creating a sense of movement even when the watch is static.',
            'White gold was chosen for its ability to complement a range of styles and occasions. Unlike yellow gold, it provides a neutral foundation that works with both formal and casual attire. The dial\'s sunburst finish adds visual interest without being ostentatious.',
            'This timepiece is for those who appreciate the finer things but express their taste through subtlety rather than boldness. It is elegant, refined, and timeless—a watch that will never go out of style because it was never in fashion to begin with.'
        ],
    },
    'vanguard-aerosport': {
        description: 'Taking flight with precision engineering.',
        originStory: [
            'The Vanguard Aerosport represents the intersection of aviation heritage and modern watchmaking. Inspired by the instruments found in the cockpits of classic aircraft, this timepiece combines the legibility requirements of tool watches with the aesthetic refinement of luxury timepieces.',
            'The carbon fiber case is not merely an aesthetic choice—it provides exceptional strength-to-weight ratio while offering a distinctive visual texture. Each case features a unique pattern, ensuring that no two watches are exactly alike. The material\'s matte finish reduces glare, improving legibility in bright conditions.',
            'Over two hundred hours of development went into ensuring that every element serves both form and function. The large, luminescent markers are designed for quick reading at a glance, while the overall aesthetic remains sophisticated and refined.'
        ],
        designInspiration: [
            'The design draws directly from aviation instruments, particularly altimeters and navigation equipment from the golden age of flight. The dial layout prioritizes clarity, with bold markers and hands that can be read instantly. The color scheme—black, white, and subtle accent colors—ensures high contrast in all lighting conditions.',
            'Carbon fiber was chosen not only for its technical properties but for its association with cutting-edge technology and performance. The material\'s texture adds visual interest while reinforcing the watch\'s sporting character. The large case size accommodates the legibility requirements while maintaining proportional elegance.',
            'This is a timepiece for those who appreciate both history and innovation, who understand that the best designs serve their purpose beautifully. It is equally at home in the cockpit or the boardroom, a companion for those who value both function and form.'
        ],
    },
    'vanguard-chronique': {
        description: 'Chronicling the boldest adventures.',
        originStory: [
            'The Vanguard Chronique combines the timing capabilities of a chronograph with the durability and legibility of a tool watch. This is a timepiece designed for those who live actively, who need instruments that can keep up with their adventures while maintaining aesthetic sophistication.',
            'Forged in titanium, the Chronique is remarkably lightweight yet exceptionally durable. The material\'s natural corrosion resistance makes it ideal for activities near water or in challenging environments. The case features a combination of brushed and polished surfaces, creating visual depth while maintaining the tool watch aesthetic.',
            'The chronograph complication, allowing for the measurement of elapsed time, is executed with the same precision and attention to detail found throughout the Clement & Co. collection. Each pusher is carefully calibrated, and the sub-dials are positioned for optimal legibility and visual balance.'
        ],
        designInspiration: [
            'The design draws inspiration from military and diving watches, specifically the robust, legible instruments used by professionals. The large markers and hands ensure readability in all conditions, while the overall aesthetic remains sophisticated enough for non-sporting occasions.',
            'Titanium provides the perfect balance of strength, lightness, and durability. The material\'s natural gray tone creates a distinctive appearance that sets it apart from steel watches. The dial\'s layout prioritizes function while maintaining visual harmony.',
            'This timepiece appeals to those who lead active lives but refuse to compromise on quality or aesthetics. It is a tool watch elevated to luxury status, built to accompany its owner through life\'s adventures while maintaining the refined character expected from Clement & Co.'
        ],
    },
};

/**
 * Get content for a product by slug
 */
export function getProductContent(slug: string): ProductContent | null {
    return PRODUCT_CONTENT[slug] || null;
}

