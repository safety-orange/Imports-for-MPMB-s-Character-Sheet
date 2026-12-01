var iFileName = "legacy_20151103_SCAG.js";
RequiredSheetVersion("24.2.0");
// This file adds the player-material from Sword Coast Adventure Guide to MPMB's Character Record Sheet that has not (yet) been replaced in any rulebook for the 5.5e (2024) rules

// Define the source
SourceList["S"] = {
	name: "Sword Coast Adventure Guide",
	abbreviation: "SCAG",
	group: "Legacy Campaign Sourcebooks",
	campaignSetting: "Forgotten Realms",
	url: "https://dnd.wizards.com/products/sword-coast-adventurers-guide",
	date: "2015/11/03",
	defaultExcluded: true,
};

// Races
AddSubRace("halfling", "ghostwise", {
	regExpSearch: /^(?=.*\b(halflings?|hobbits?)\b)(?=.*ghostwise).*$/i,
	name: "Ghostwise Halfling",
	source: [["S", 110]],
	plural: "Ghostwise halflings",
	speed: { walk: { spd: 25, enc: 15 } },
	languageProfs: ["Common", "Halfling"],
	trait: [
		"**Ghostwise Halfling**",
		"##\u25C6 Lucky##. When I roll a 1 on an attack roll, ability check, or saving throw, I can reroll the die and must use the new roll.",
		"##\u25C6 Halfling Nimbleness##. I can move through the space of any creature that is of a size larger than me.",
		"##\u25C6 Silent Speech##. I can speak telepathically to any one creature within 30 ft of me. It only understands me if we share a language.",
	],
});
AddSubRace("dwarf", "gray", {
	regExpSearch: /^((?=.*\bduergars?\b)|((?=.*\b(dwarfs?|dwarves|dwarfish|dwarvish|dwarven)\b)(?=.*\b(grey|gray|underdark)\b))).*$/i,
	name: "Duergar",
	sortname: "Gray Dwarf (Duergar)",
	source: [["S", 104], ["MToF", 81]],
	plural: "Duergar",
	speed: { walk: { spd: 25, enc: 25 } },
	languageProfs: ["Common", "Dwarvish", "Undercommon"],
	vision: [["Darkvision", 120], ["Sunlight Sensitivity", 0]],
	savetxt: { adv_vs: ["Charmed", "Illusions", "Paralyzed", "Poisoned"] },
	weaponProfs: [false, false, ["battleaxe", "handaxe", "warhammer", "light hammer"]],
	toolProfs: [["Smith, Brewer, or Mason Tools", 1]],
	calcChanges: null, // no Dwarven Toughness
	trait: [
		"**Duergar**",
		"##\u25C6 Stonecunning##. Whenever I make an Int (History) check related to the origin of stonework, I am considered proficient in the skill and add double my Proficiency Bonus to the check.",
		"##\u25C6 Sunlight Sensitivity##. Disadvantage on attack rolls and Wisdom (Perception) checks that rely on sight when I or what I am trying to attack/perceive is in direct sunlight.",
		"##\u25C6 Duergar Magic##. 3rd: *Enlarge/Reduce* to enlarge; 5th: *Invisibility*. If not in direct sunlight, I can cast both spells on myself once per Long Rest without Material components, using Int.",
	],
	spellcastingAbility: 4,
	features: {
		"stonecunning": null, // not the PHB'24 Tremorsense version
		"enlarge": {
			name: "Duergar Magic (level 3)",
			minlevel: 3,
			spellcastingBonus: [{
				name: "Duergar Magic (level 3)",
				spells: ["enlarge/reduce"],
				selection: ["enlarge/reduce"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"enlarge/reduce": {
					name: "Enlarge",
					reqLoS: false,
					range: "Self",
					components: "V,S",
					compMaterial: "",
					save: "",
					description: "I'm Enlarged: +1 size, Adv on Str checks/saves, +1d4 weapon/unarmed dmg; not in direct sunlight",
					dependencies: null,
					changes: "Using Duergar Magic, I cast *Enlarge/Reduce* while I'm not in direct sunlight, but only to enlarge myself.",
				},
			},
		},
		"invisibility": {
			name: "Duergar Magic (level 5)",
			minlevel: 5,
			spellcastingBonus: [{
				name: "Duergar Magic (level 5)",
				spells: ["invisibility"],
				selection: ["invisibility"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"invisibility": {
					range: "Self",
					components: "V,S",
					compMaterial: "",
					description: "I and worn/carried become Invisible; attacking, casting, or dealing dmg ends it; not in direct sunlight",
					changes: "Using Duergar Magic, I can cast *Invisibility* while I'm not in direct sunlight, but only on myself.",
				},
			},
		},
	},
});
// [dupl_start] Reprint from Elemental Evil Player's Companion
if (!RaceSubList["gnome-deep"]) {
	AddSubRace("gnome", "deep", {
		regExpSearch: /^((?=.*svirfneblin)|((?=.*\bgnomes?\b)(?=.*\b(underdarks?|deep|depths?)\b))).*$/i,
		name: "Svirfneblin",
		sortname: "Deep Gnome (Svirfneblin)",
		source: [["E", 7], ["S", 115], ["MToF", 113]],
		plural: "Svirfneblin",
		speed: { walk: { spd: 25, enc: 15 } },
		languageProfs: ["Common", "Gnomish", "Undercommon"],
		vision: [["Darkvision", 120]],
		savetxt: { text: ["Adv on Int/Wis/Cha saves vs magic"] },
		age: " are considered full-grown adults when they reach 25 and live 200 to 250 years",
		height: " stand between 3 and 3 1/2 feet tall (2'9\" + 2d4\")",
		weight: " weigh around 90 lb (80 + 2d4 \xD7 1d4 lb)",
		heightMetric: " stand between 90 and 105 cm tall (85 + 5d4 cm)",
		weightMetric: " weigh around 50 kg (35 + 5d4 \xD7 4d4 / 10 kg)",
		trait: [
			"**Svirfneblin**",
			"##\u25C6 Gnomish Cunning##. I have Advantage on Intelligence, Wisdom, and Charisma saving throws against magic.",
			"##\u25C6 Stone Camouflage##. I have Advantage on Dexterity (Stealth) checks to hide in rocky terrain.",
		],
	});
} // dupl_end

// Racial variants
// [dupl_start] Make sure the Half-Elf exists
if (!RaceList["half-elf"]) {
	RaceList["half-elf"] = {
		regExpSearch: /^(?=.*half)(?=.*(elf|elv|drow|silvanesti|qualinesti|grugach|kagonesti)).*$/i,
		name: "Half-Elf",
		source: [["SRD", 6], ["P", 39], ["SCAG", 0]],
		plural: "Half-elves",
		size: 3,
		speed: { walk: { spd: 30, enc: 20 } },
		languageProfs: ["Common", "Elvish", 1],
		vision: [["Darkvision", 60]],
		savetxt: {
			text: ["Sleep magic"],
			adv_vs: ["Charmed"],
		},
		skillstxt: "Choose any two skills",
		age: " reach adulthood around age 20 and often live over 180 years",
		height: " range from 5 to 6 feet tall (4'9\" + 2d8\")",
		weight: " weigh around 155 lb (110 + 2d8 \xD7 2d4 lb)",
		heightMetric: " range from 1,5 to 1,8 metres tall (145 + 5d8 cm)",
		weightMetric: " weigh around 70 kg (50 + 5d8 \xD7 4d4 / 10 kg)",
		trait: [
			"**Half-Elf**",
			"##\u25C6 Fey Ancestry##. I have Advantage on saving throws against being Charmed, and magic can't put me to sleep.",
			"##\u25C6 Skill Versatility##. I gain proficiency in two skills of my choice.",
		],
	};
} // dupl_end
AddSubRace("half-elf", "aquatic", {
	regExpSearch: /aquatic/i,
	name: "Half-Aquatic Elf",
	source: [["S", 116]],
	plural: "Half-aquatic elves",
	speed: {
		walk: { spd: 30, enc: 20 },
		swim: { spd: 30, enc: 20 },
	},
	skillstxt: null,
	trait: [
		"**Half-Aquatic Elf**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saving throws against being Charmed, and magic can't put me to sleep.",
		"##\u25C6 Swimming Speed##. My aquatic heritage gives me a 30 ft Swim Speed.",
	],
}, true);
AddSubRace("half-elf", "cantrip", {
	regExpSearch: /cantrip/i,
	name: "Half-High Elf",
	sortname: "Half-High Elf (Cantrip)",
	source: [["S", 116]],
	plural: "Half-high elves",
	skillstxt: null,
	trait: [
		"**Half-High Elf**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saving throws against being Charmed, and magic can't put me to sleep.",
		"##\u25C6 Cantrip##. I know one cantrip of my choice from the Wizard spell list. Intelligence is my spellcasting ability for it.",
	],
	spellcastingAbility: 4,
	spellcastingBonus: [{
		name: "High Elf Cantrip",
		"class": "wizard",
		level: [0, 0],
		firstCol: "atwill",
	}],
}, true);
AddSubRace("half-elf", "drow magic", {
	regExpSearch: /^(?=.*drow)(?=.*magic).*$/i,
	name: "Half-Drow",
	sortname: "Half-Drow (Drow Magic)",
	source: [["S", 116]],
	plural: "Half-drow",
	skillstxt: null,
	trait: [
		"**Half-Drow**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saving throws against being Charmed, and magic can't put me to sleep.",
		"##\u25C6 Drow Magic##. I know the *Dancing Lights* cantrip.",
		"Once I reach 3rd level, I can cast *Faerie Fire* once per Long Rest.",
		"Once I reach 5th level, I can also cast *Darkness* once per Long Rest.",
		"Charisma is my spellcasting ability for these spells.",
	],
	spellcastingAbility: 6,
	spellcastingBonus: [{
		name: "Drow Magic (level 1)",
		spells: ["dancing lights"],
		selection: ["dancing lights"],
		firstCol: "atwill",
	}],
	features: {
		"faerie fire": {
			name: "Drow Magic (level 3)",
			minlevel: 3,
			spellcastingBonus: [{
				name: "Drow Magic (level 3)",
				spells: ["faerie fire"],
				selection: ["faerie fire"],
				firstCol: "oncelr",
			}],
		},
		"darkness": {
			name: "Drow Magic (level 5)",
			minlevel: 5,
			spellcastingBonus: [{
				name: "Drow Magic (level 5)",
				spells: ["darkness"],
				selection: ["darkness"],
				firstCol: "oncelr",
			}],
		},
	},
}, true);
AddSubRace("half-elf", "elf weapon training", {
	sortname: "Half-Wood Elf (Elf Weapon Training)",
	regExpSearch: /^(?=.*\b(elf|elven)\b)(?=.*weapon)(?=.*training).*$/i,
	source: [["S", 116]],
	skillstxt: null,
	trait: [
		"**Half-Wood Elf**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saving throws against being Charmed, and magic can't put me to sleep.",
		"##\u25C6 Elf Weapon Training##. I have proficiency with the Longsword, Shortsword, Longbow, and Shortbow.",
	],
	weaponProfs: [false, false, ["longsword", "shortsword", "longbow", "shortbow"]],
}, true);
AddSubRace("half-elf", "fleet of foot", {
	regExpSearch: /^(?=.*fleet)(?=.*\b(foot|feet)\b).*$/i,
	name: "Half-Wood Elf",
	sortname: "Half-Wood Elf (Fleet of Foot)",
	source: [["S", 116]],
	plural: "Half-wood elves",
	speed: {
		walk: { spd: 35, enc: 25 },
	},
	skillstxt: null,
	trait: [
		"**Half-Wood Elf**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saving throws against being Charmed, and magic can't put me to sleep.",
		"##\u25C6 Fleet of Foot##. My Speed is 35 ft.",
	],
}, true);
AddSubRace("half-elf", "mask of the wild", {
	regExpSearch: /^(?=.*\bmasks?\b)(?=.*\bwilds?\b).*$/i,
	name: "Half-Wood Elf",
	sortname: "Half-Wood Elf (Mask of the Wild)",
	source: [["S", 116]],
	plural: "Half-wood elves",
	skillstxt: null,
	trait: [
		"**Half-Wood Elf**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saving throws against being Charmed, and magic can't put me to sleep.",
		"##\u25C6 Mask of the Wild##. I can attempt to Hide even when I am only Lightly Obscured by foliage, heavy rain, falling snow, mist, and other natural phenomena.",
	],
}, true);
AddSubRace("tiefling", "winged", {
	regExpSearch: /wing/i,
	name: "Winged Tiefling",
	source: [["S", 118]],
	plural: "Winged tieflings",
	speed: {
		walk: { spd: 30, enc: 20 },
		fly: { spd: 30, enc: 0 },
	},
	trait: [
		"**Winged Tiefling**",
		"##\u25C6 Wings##. I have bat-like wings sprouting from my shoulder blades that give me 30 ft Fly Speed when I'm not wearing Heavy Armor.",
	].concat(RaceList.tiefling.trait),
});

// Subclasses
AddSubClass("barbarian", "battlerager", {
	regExpSearch: /(battlerager|kuldjargh)/i,
	subname: "Path of the Battlerager",
	subnameShort: "Battlerager",
	fullname: "Battlerager",
	source: [["S", 121]],
	abilitySave: 6,
	features: {
		"subclassfeature3": {
			name: "Battlerager Armor",
			source: [["S", 121]],
			minlevel: 3,
			description: desc([
				"I gain proficiency with Spiked Armor both as an armor and as a weapon.",
				"As a Bonus Action while in Rage, I can attack once with my armor spikes. With my Spiked Armor I do 3 Piercing damage when I use my Attack action to grapple.",
			]),
			action: [["bonus action", "Armor Spikes attack (in Rage)"]],
			armorOptions: [{
				regExpSearch: /^(?!.*(dragon|draconic|beast))(?=.*spike(d|s))(?=.*armou?r).*$/i,
				name: "Spiked armor",
				source: [["S", 121]],
				type: "medium",
				ac: 14,
				stealthdis: true,
				weight: 45,
			}],
			weaponOptions: [{
				regExpSearch: /^(?=.*armou?r)(?=.*spike).*$/i,
				name: "Armor spikes",
				source: [["S", 121]],
				ability: 1,
				type: "armor spikes",
				damage: [1, 4, "piercing"],
				range: "Melee",
				description: "Does 3 Piercing damage when grappling during my Attack action",
				abilitytodamage: true,
				selectNow: true,
			}],
			weaponProfs: [false, false, ["armor spikes"]],
			eval: function () {
				AddString("Proficiency Armor Other Description", "Spiked Armor", ", ");
			},
			removeeval: function () {
				RemoveString("Proficiency Armor Other Description", "Spiked Armor");
			},
		},
		"subclassfeature6": {
			name: "Reckless Abandon",
			source: [["S", 121]],
			minlevel: 6,
			description: desc("If I use Reckless Attack during Rage, I also gain Temporary HP equal to my Con mod."),
		},
		"subclassfeature10": {
			name: "Battlerager Charge",
			source: [["S", 121]],
			minlevel: 10,
			description: desc("As a Bonus Action while in Rage, I can use the Dash action."),
			action: [["bonus action", " (in Rage)"]],
		},
		"subclassfeature14": {
			name: "Spiked Retribution",
			source: [["S", 121]],
			minlevel: 14,
			description: desc("When I'm hit in melee by an attacker within 5 ft, it takes 3 Piercing damage. This only works while I'm wearing Spiked Armor in Rage and I'm not Incapacitated."),
		},
	},
}, true);
AddSubClass("monk", "way of the long death", {
	regExpSearch: /^(?=.*\blong)(?=.*\b(death|dead))((?=.*(monk|monastic))|(((?=.*martial)(?=.*(artist|arts)))|((?=.*spiritual)(?=.*warrior)))).*$/i,
	subname: "Way of the Long Death",
	subnameShort: "Long Death",
	source: [["S", 130]],
	features: {
		"subclassfeature3": {
			name: "Touch of Death",
			source: [["S", 130]],
			minlevel: 3,
			description: desc("If I reduce someone within 5 ft to 0 HP, I gain Wis mod + Monk level Temporary HP."),
		},
		"subclassfeature6": {
			name: "Hour of Reaping",
			source: [["S", 130]],
			minlevel: 6,
			description: desc("As an action, all creatures within 30 feet of me must make a Wisdom saving throw or be Frightened until the end of my next turn."),
			action: [["action", ""]],
		},
		"subclassfeature11": {
			name: "Mastery of Death",
			source: [["S", 131]],
			minlevel: 11,
			additional: "1 Focus Point",
			description: desc("When I'm reduced to 0 HP, I can expend 1 Focus Point to have 1 HP instead."),
			"touch of the long death": {
				name: "Touch of the Long Death",
				extraname: "Long Death 17",
				source: [["S", 131]],
				additional: "1-10 Focus Points",
				description: desc("As an action, a target within 5 ft takes 2d10 Necrotic damage per Focus Point I spent. It can make a Constitution saving throw to halve the damage."),
				action: [["action", ""]],
			},
			autoSelectExtrachoices: [{
				extrachoice: "touch of the long death",
				minlevel: 17,
			}],
		},
	},
}, true);
AddSubClass("monk", "way of the sun soul", {
	regExpSearch: /^(?=.*\bsun)(?=.*\b(soul|spirit))((?=.*(warrior|monk|monastic))|(((?=.*martial)(?=.*(artist|arts)))|((?=.*spiritual)(?=.*warrior)))).*$/i,
	subname: "Way of the Sun Soul",
	subnameShort: "Sun Soul",
	source: [["S", 131], ["X", 35]],
	features: {
		"subclassfeature3": {
			name: "Radiant Sun Bolt",
			source: [["S", 131], ["X", 35]],
			minlevel: 3,
			additional: "1 Focus Point for 2 extra attacks",
			description: desc("I gain a ranged spell attack that I can use as an attack in the Attack action. If I do this and spend 1 Focus Point, I can make 2 of these attacks as a Bonus Action."),
			action: [["bonus action", " (2\xD7 with Attack action)"]],
			weaponOptions: [{
				regExpSearch: /^(?=.*radiant)(?=.*(sun|light))(?=.*bolt).*$/i,
				name: "Radiant Sun Bolt",
				source: [["S", 131], ["X", 35]],
				ability: 2,
				type: "Spell",
				damage: [1, 4, "radiant"],
				range: "30 ft",
				description: "If used in an Attack action, expend 1 FP to use it twice as a Bonus Action",
				monkweapon: true,
				abilitytodamage: true,
				selectNow: true,
			}],
			"searing arc strike": {
				name: "Searing Arc Strike",
				extraname: "Sun Soul 6",
				source: [["S", 131], ["X", 35]],
				description: desc("After taking the Attack action, I can cast *Burning Hands* as a Bonus Action. For every additional Focus Point I spend, *Burning Hands* is cast at 1 higher spell level. The maximum total Focus Points I can spend for this (including the 2) is half my Monk level."),
				additional: levels.map(function (n) {
					if (n < 3) return "";
					var xtrKi = Math.max(0,Math.floor(n / 2) - 2);
					return "2 FP + max " + xtrKi + " FP";
				}),
				action: [["bonus action", " (after Attack action)"]],
				spellcastingBonus: [{
					name: "Searing Arc Strike",
					spells: ["burning hands"],
					selection: ["burning hands"],
					firstCol: 2,
				}],
				spellFirstColTitle: "FP",
				spellChanges: {
					"burning hands": {
						time: "Bns",
						description: "3d6+1d6/extra FP Fire dmg; save halves; unattended flammable objects ignite (FP max 1/2 Monk lvl)",
						changes: "After I use the Attack action, I can cast *Burning Hands* as a Bonus Action by spending 2 Focus Points. I can even spend additional Focus Points to increase its spell level. The total amount of Focus Points I can spend on it is half my Monk level.",
					},
				},
			},
			autoSelectExtrachoices: [{
				extrachoice: "searing arc strike",
				minlevel: 6,
			}],
		},
		"subclassfeature11": {
			name: "Searing Sunburst",
			source: [["S", 131], ["X", 35]],
			minlevel: 11,
			description: desc("As an action, anyone in a 20-ft radius light on a point within 150 ft makes a Con save. If failed and not behind opaque total cover, it takes 2d6 (+ 2d6/Focus Point) Radiant damage."),
			action: [["action", ""]],
			additional: "0 Focus Points + max 3 Focus Points",
			weaponOptions: [{
				regExpSearch: /^(?=.*searing)(?=.*sunburst).*$/i,
				name: "Searing Sunburst",
				source: [["S", 131], ["X", 35]],
				ability: 5,
				type: "Spell",
				damage: [2, 6, "radiant"],
				range: "150 ft",
				description: "All in 20-ft radius; Con save - success no damage; +2d6 damage per FP (max 3 FP)",
				abilitytodamage: false,
				dc: true,
				useSpellMod: "monk",
				selectNow: true,
			}],
		},
		"subclassfeature17": {
			name: "Sun Shield",
			source: [["S", 131], ["X", 35]],
			minlevel: 17,
			description: desc("As a Reaction, when I'm hit by a melee attack, I can deal 5 + Wis mod Radiant damage. I can only do this while my light aura is on, which I can turn on/off as a Bonus Action."),
			action: [["bonus action", " (start/stop)"], ["reaction", " (hit in melee)"]],
			additional: "30-ft rad Bright + 30-ft Dim Light",
		},
	},
}, true);
AddSubClass("paladin", "oath of the crown", {
	regExpSearch: /^(?=.*(crown|king|country))(((?=.*paladin)|((?=.*(exalted|sacred|holy|divine))(?=.*(knight|warrior|warlord|trooper))))).*$/i,
	subname: "Oath of the Crown",
	subnameShort: "Crown",
	source: [["S", 133]],
	features: {
		"subclassfeature3": {
			name: "Champion Challenge",
			source: [["S", 133]],
			minlevel: 3,
			additional: "1 Channel Divinity",
			description: desc("As a Bonus Action, I can have any chosen creatures within 30 ft of me make a Wis save or be unable to willingly move more than 30 ft away from me. The effect ends if I'm Incapacitated, die, or it is moved more than 30 ft away from me."),
			action: [["bonus action", " (Channel Divinity)"]], // changed to Bonus Action per errata (v1.0, 2017)
			spellcastingExtra: ["command", "compelled duel", "warding bond", "zone of truth", "aura of vitality", "spirit guardians", "banishment", "guardian of faith", "circle of power", "geas"],
		},
		"subclassfeature3.1": {
			name: "Turn the Tide",
			source: [["S", 133]],
			minlevel: 3,
			additional: "1 Channel Divinity",
			description: desc("As a Bonus Action, any chosen creatures within 30 ft that can hear me each regain 1d6 + my Charisma modifier HP, up to half of its total HP."),
			action: [["bonus action", " (Channel Divinity)"]],
		},
		"subclassfeature7": {
			name: "Divine Allegiance",
			source: [["S", 133]],
			minlevel: 7,
			description: desc("When a creature within 5 feet of me takes damage, I can substitute my HP for it. The creature takes no damage and I take all of it. This damage can't be prevented."),
			action: [["reaction", ""]],
		},
		"subclassfeature15": {
			name: "Unyielding Spirit",
			source: [["S", 133]],
			minlevel: 15,
			description: desc("I have Advantage on saving throws against effects that paralyze or stun."),
			savetxt: { adv_vs: ["Paralyzed", "Stunned"] },
		},
		"subclassfeature20": {
			name: "Exalted Champion",
			source: [["S", 133]],
			minlevel: 20,
			description: desc([
				"As an action, I gain the following benefits for 1 hour or until I'm Incapacitated:",
				" \u2022 " + "Resistance to Bludgeoning, Piercing, and Slashing damage from nonmagical weapons.",
				" \u2022 " + "My allies within 30 ft of me and I have Advantage on Wisdom and Death Saves.",
			]),
			recovery: "Long Rest",
			usages: 1,
			action: [["action", ""]],
		},
	},
}, true);
AddSubClass("rogue", "mastermind", {
	regExpSearch: /^(?!.*(barbarian|bard|cleric|druid|fighter|monk|paladin|ranger|sorcerer|warlock|wizard))(?=.*(mastermind|strategist)).*$/i,
	subname: "Mastermind",
	fullname: "Mastermind",
	source: [["S", 135], ["X", 46]],
	features: {
		"subclassfeature3": {
			name: "Master of Intrigue",
			source: [["S", 135], ["X", 46]],
			minlevel: 3,
			description: desc("I gain proficiency with disguise kits, forgery kits, one gaming set, and two languages. I can mimic speech patterns and accents if I've heard them for at least 1 minute."),
			languageProfs: [2],
			toolProfs: ["Disguise Kit", "Forgery Kit", ["Gaming Set", 1]],
		},
		"subclassfeature3.1": {
			name: "Master of Tactics",
			source: [["S", 135], ["X", 46]],
			minlevel: 3,
			description: desc("I can use the Help action as a Bonus Action. This even works if the ally attacks a target within 30 ft of me that can see or hear me."),
			action: [["bonus action", ""]],
		},
		"subclassfeature9": {
			name: "Insightful Manipulator",
			source: [["S", 135], ["X", 46]],
			minlevel: 9,
			description: desc([
				"By spending 1 minute observing/interacting outside of combat I can learn capabilities. The DM tells me if the target is my equal, superior, or inferior in regard to two things:",
				" - Intelligence score    - Wisdom score    - Charisma score    - Class levels (if any)",
			]),
		},
		"subclassfeature13": {
			name: "Misdirection",
			source: [["S", 135], ["X", 46]],
			minlevel: 13,
			description: desc("As a Reaction, I can redirect an attack meant for me to a creature within 5 ft of me. This only works if the creature is providing me with cover against the attack."),
			action: [["reaction", ""]],
		},
		"subclassfeature17": {
			name: "Soul of Deceit",
			source: [["S", 135], ["X", 46]],
			minlevel: 17,
			description: desc("My thoughts can't be read by telepathy or similar means and I can project false thoughts. For that, I must pass a Cha (Deception) vs Wis (Insight) check to fool the mind reader. Magic always determines I'm truthful and I can't be magically compelled to tell the truth."),
		},
	},
}, true);
AddSubClass("rogue", "swashbuckler", {
	regExpSearch: /^(?!.*(barbarian|bard|cleric|druid|fighter|monk|paladin|ranger|sorcerer|warlock|wizard))(?=.*swashbuckl).*$/i,
	subname: "Swashbuckler",
	fullname: "Swashbuckler",
	source: [["S", 135], ["X", 47]],
	features: {
		"subclassfeature3": {
			name: "Fancy Footwork",
			source: [["S", 135], ["X", 47]],
			minlevel: 3,
			description: desc("Enemies I make a melee attack against in my turn can't use Opportunity Attacks on me. This lasts until the end of my current turn."),
		},
		"subclassfeature3.1": {
			name: "Rakish Audacity",
			source: [["S", 136], ["X", 47]],
			minlevel: 3,
			description: desc("I don't need Advantage to sneak attack if my target is the only one within 5 ft of me. I still can't sneak attack if I have Disadv. I add my Charisma modifier to Initiative rolls."),
			addMod: { type: "skill", field: "Init", mod: "max(Cha|0)", text: "I can add my Charisma modifier to Initiative rolls." },
		},
		"subclassfeature9": {
			name: "Panache",
			source: [["S", 136], ["X", 47]],
			minlevel: 9,
			description: desc([
				"As an action, I can beguile a creature that hears and understands me, for 1 minute. It must succeed on a Wis (Insight) check opposed by my Cha (Persuasion) or be affected as:",
				" \u2022 A hostile target gains Disadv on attacks and can't do Opportunity Attacks vs not-me. This effect ends if an ally attacks or casts a spell vs it, or if it and I are 60 ft apart.",
				" \u2022 Targets that are not hostile are Charmed and regard me as a friendly acquaintance. This effect ends if me or an ally do anything harmful to it.",
			]),
			action: [["action", ""]],
		},
		"subclassfeature13": {
			name: "Elegant Maneuver",
			source: [["S", 136], ["X", 47]],
			minlevel: 13,
			description: desc("As a Bonus Action, I can gain Adv on my next Dex (Acrobatics) or Str (Athletics) check."),
			action: [["bonus action", ""]],
		},
		"subclassfeature17": {
			name: "Master Duelist",
			source: [["S", 136], ["X", 47]],
			minlevel: 17,
			description: desc("Once per Short Rest, when I miss with an attack roll, I can roll again with Advantage."),
			recovery: "Short Rest",
			usages: 1,
		},
	},
}, true);
AddSubClass("sorcerer", "storm sorcery", {
	regExpSearch: /^(?=.*(sorcerer|witch))((?=.*(storm|tempest|hurricane))|((?=.*air)(?=.*element))).*$/i,
	subname: "Storm Sorcery",
	fullname: "Storm Sorcerer",
	source: [["S", 137], ["X", 51]],
	features: {
		"subclassfeature3": {
			name: "Wind Speaker",
			source: [["S", 137], ["X", 52]],
			minlevel: 3,
			description: desc("I can speak, read, and write Primordial (and its dialects Aquan, Auran, Ignan, Terran)."),
			languageProfs: ["Primordial"],
		},
		"subclassfeature3.1": {
			name: "Tempestuous Magic",
			source: [["S", 137], ["X", 52]],
			minlevel: 3,
			description: desc("As a Bonus Action, before or after casting a 1st-level or higher spell, I can fly 10 ft. This movement doesn't provoke Opportunity Attacks as whirling gusts of air surround me."),
			action: [["bonus action", " (with casting)"]],
		},
		"subclassfeature6": {
			name: "Heart of the Storm",
			source: [["S", 137], ["X", 52]],
			minlevel: 6,
			description: desc("I have Resistance to Lightning and Thunder damage. When I start casting a 1st-level or higher spell that deals Lightning or Thunder damage, I deal Lightning or Thunder damage to creatures of my choice that I can see within 10 ft."),
			additional: levels.map(function (n) { return n < 6 ? "" : Math.floor(n / 2) + " damage"; }),
			dmgres: ["Lightning", "Thunder"],
		},
		"subclassfeature6.1": {
			name: "Storm Guide",
			source: [["S", 137], ["X", 52]],
			minlevel: 6,
			description: desc("As an action, I can stop rain around me in a 20-ft radius, and as a Bonus Action have it resume. As a Bonus Action, I can choose the direction of wind around me in a 100-ft radius. This lasts until the end of my next turn and doesn't alter the wind's speed."),
			action: [["bonus action", ""]],
		},
		"subclassfeature14": {
			name: "Storm's Fury",
			source: [["S", 137], ["X", 52]],
			minlevel: 14,
			description: desc("As a Reaction when hit by a melee attack, I can deal Lightning damage to the attacker. The attacker must also make a Strength save or be pushed up to 20 ft away from me."),
			action: [["reaction", ""]],
			additional: levels.map(function (n) { return n < 14 ? "" : n + " Lightning damage"; }),
		},
		"subclassfeature18": {
			name: "Wind Soul",
			source: [["S", 137], ["X", 52]],
			minlevel: 18,
			description: desc([
				"I have Immunity to Lightning and Thunder damage and gain magical 60 ft Fly Speed.",
				"As an action, I reduce my Fly Speed to 30 ft and give allies 30 ft Fly Speed for 1 hour.",
				"I can do this once per Short Rest for up to 3 + my Charisma modifier allies within 30 ft.",
			]),
			action: [["action", ""]],
			savetxt: { immune: ["Lightning", "Thunder"] },
			speed: { fly: { spd: "fixed 60", enc: "fixed 60" } },
			usages: 1,
			recovery: "Short Rest",
		},
	},
}, true);
AddSubClass("warlock", "the undying", {
	regExpSearch: /^(?!.*light)(?=.*warlock)(?=.*(immortal|undying|neverending|unending)).*$/i,
	subname: "the Undying",
	source: [["S", 139]],
	features: {
		"subclassfeature3": {
			name: "Among the Dead",
			source: [["S", 139]],
			minlevel: 3,
			spellcastingExtra: ["false life", "ray of sickness", "blindness/deafness", "silence", "feign death", "speak with dead", "aura of life", "death ward", "contagion", "legend lore"],
			description: desc("I learn the *Spare the Dying* cantrip and gain Advantage on saving throws vs diseases. If an Undead targets me directly with an attack or spell, it must make a Wisdom save. On a fail, it must choose a new target or forfeit its attack or harmful spell. On a success or if I attack or cast a harmful spell on it, it is Immune for 24 hours."),
			savetxt: { adv_vs: ["disease"] },
			spellcastingBonus: [{
				name: "Among the Dead",
				spells: ["spare the dying"],
				selection: ["spare the dying"],
			}],
		},
		"subclassfeature6": {
			name: "Defy Death",
			source: [["S", 140]],
			minlevel: 6,
			description: desc("I regain 1d8 + my Constitution modifier in HP when I succeed on a Death Saving Throw. I also regain this amount whenever I use *Spare the Dying* to stabilize a creature."),
			recovery: "Long Rest",
			usages: 1,
		},
		"subclassfeature10": {
			name: "Undying Nature",
			source: [["S", 140]],
			minlevel: 10,
			description: desc("I can hold my breath indefinitely and I don't require food, water, or sleep (I still need rest). I age more slowly, only 1 year for every 10 years that pass, and I can't be magically aged."),
		},
		"subclassfeature14": {
			name: "Indestructible Life",
			source: [["S", 140]],
			minlevel: 14,
			description: desc("As a Bonus Action, I can regain HP and reattach severed body parts."),
			action: [["bonus action", ""]],
			recovery: "Short Rest",
			usages: 1,
			additional: levels.map(function (n) { return n < 14 ? "" : "1d8 + " + n + " HP"; }),
		},
	},
}, true);

// Backgrounds
BackgroundList["city watch"] = {
	regExpSearch: /^(?=.*city)(?=.*(watch|guard)).*$/i,
	name: "City Watch",
	source: [["S", 145]],
	skills: ["Athletics", "Insight"],
	gold: 10,
	equipright: [
		["Uniform of my unit", "", 3],
		["Insignia of rank", "", ""],
		["Horn", "", 2],
		["Manacles", "", 6],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Watcher's Eye",
	languageProfs: [2],
	lifestyle: "modest",
};
AddBackgroundVariant("city watch", "investigator", {
	regExpSearch: /^(?=.*city)(?=.*(watch|guard))(?=.*(investigator|inspector)).*$/i,
	name: "City Watch Investigator", // Name changed so it doesn't conflict with VRGtR investigator
	skills: ["Insight", "Investigation"],
});
BackgroundList["clan crafter"] = {
	regExpSearch: /^(?=.*clan)(?=.*(crafter|smith|builder|miner)).*$/i,
	name: "Clan Crafter",
	source: [["S", 145]],
	skills: ["History", "Insight"],
	gold: 5,
	equipleft: [
		["Set of artisan's tools", "", ""],
		["Maker's mark chisel", "", 0.5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Belt pouch (with coins and 10 gp gem)", "", 1],
	],
	feature: "Respect of the Stout Folk",
	toolProfs: [["An Artisan's Tools", 1]],
	languageProfs: ["Dwarvish"],
	lifestyle: "comfortable",
};
BackgroundList["cloistered scholar"] = {
	regExpSearch: /^(?=.*cloistered)(?=.*scholar).*$/i,
	name: "Cloistered Scholar",
	source: [["S", 146]],
	skills: ["History"],
	skillstxt: "History and choose one from Arcana, Nature, and Religion",
	gold: 10,
	equipleft: [
		["Ink, 1 ounce bottle of", 1, ""],
		["Quill", "", ""],
		["Parchment, sheets of", 1, ""],
		["Small penknife", "", 0.5],
		["Borrowed book", "", 5],
	],
	equipright: [
		["Scholar's robes", "", 3],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Library Access",
	extra: ["Name your Library"],
	languageProfs: [2],
	lifestyle: "modest",
};
BackgroundList["courtier"] = {
	regExpSearch: /courtier/i,
	name: "Courtier",
	source: [["S", 146]],
	skills: ["Insight", "Persuasion"],
	gold: 5,
	equipright: [
		["Fine clothes", "", 3],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Court Functionary",
	languageProfs: [2],
	lifestyle: "comfortable",
};
BackgroundList["faction agent"] = {
	regExpSearch: /^(?=.*agent)(?=.*(faction|harper|order of the gauntlet|emerald enclave|lord.?s alliance|zhentarim)).*$/i,
	name: "Faction Agent",
	source: [["S", 147]],
	skills: ["Insight"],
	skillstxt: "Insight and choose one Intelligence, Wisdom, or Charisma skill",
	gold: 15,
	equipleft: [
		["Copy of seminal faction's text", "", ""],
	],
	equipright: [
		["Common clothes", "", 3],
		["Badge or emblem of faction", "", ""],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Safe Haven",
	extra: [
		"Select a Faction",
		"The Harpers",
		"The Order of the Gauntlet",
		"The Emerald Enclave",
		"The Lord's Alliance",
		"The Zhentarim",
	],
	languageProfs: [2],
	lifestyle: "modest",
};
BackgroundList["far traveler"] = {
	regExpSearch: /^(?=.*far)(?=.*traveler).*$/i,
	name: "Far Traveler",
	source: [["S", 148]],
	skills: ["Insight", "Perception"],
	gold: 5,
	equipleft: [
		["Gaming set or musical instrument", "", ""],
		["Poorly wrought maps", "", ""],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Piece of jewelry worth 10 gp", "", ""],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "All Eyes on You",
	trait: [
		"I have different assumptions from those around me concerning personal space, blithely invading others' space in innocence, or reacting to ignorant invasion of my own.",
		"I have my own ideas about what is and is not food, and I find the eating habits of those around me fascinating, confusing, or revolting.",
		"I have a strong code of honor or sense of propriety that others don't comprehend.",
		"I express affection or contempt in ways that are unfamiliar to others.",
		"I honor my deities through practices that are foreign to this land.",
		"I begin or end my day with small traditional rituals that are unfamiliar to those around me.",
	],
	ideal: [
		["Open",
			"Open: I have much to learn from the kindly folk I meet along my way. (Good)",
		],
		["Reserved",
			"Reserved: As someone new to these strange lands, I am cautious and respectful in my dealings. (Lawful)",
		],
		["Adventure",
			"Adventure: I'm far from home, and everything is strange and wonderful! (Chaotic)",
		],
		["Cunning",
			"Cunning: Though I may not know their ways, neither do they know mine, which can be to my advantage. (Evil)",
		],
		["Inquisitive",
			"Inquisitive: Everything is new, but I have a thirst to learn. (Neutral)",
		],
		["Suspicious",
			"Suspicious: I must be careful, for I have no way of telling friend from foe here. (Any)",
		],
	],
	bond: [
		"So long as I have this token from my homeland, I can face any adversity in this strange land.",
		"The gods of my people are a comfort to me so far from home.",
		"I hold no greater cause than my service to my people.",
		"My freedom is my most precious possession. I'll never let anyone take it from me again.",
		"I'm fascinated by the beauty and wonder of this new land.",
		"Though I had no choice, I lament having to leave my loved one(s) behind. I hope to see them again one day.",
	],
	flaw: [
		"I am secretly (or not so secretly) convinced of the superiority of my own culture over that of this foreign land.",
		"I pretend not to understand the local language in order to avoid interactions I would rather not have.",
		"I have a weakness for the new intoxicants and other pleasures of this land.",
		"I don't take kindly to some of the actions and motivations of the people of this land, because these folk are different from me.",
		"I consider the adherents of other gods to be deluded innocents at best, or ignorant fools at worst.",
		"I have a weakness for the exotic beauty of the people of these lands.",
	],
	extra: [
		"Select Why You Are Here",
		"Emissary",
		"Exile",
		"Fugitive",
		"Pilgrim",
		"Sightseer",
		"Wanderer",
	],
	toolProfs: [["A Gaming Set or Musical Instrument", 1]],
	languageProfs: [1],
	lifestyle: "modest",
};
BackgroundList["inheritor"] = {
	regExpSearch: /inheritor/i,
	name: "Inheritor",
	source: [["S", 150]],
	skills: ["Survival"],
	skillstxt: "Survival and choose one from Arcana, History, and Religion",
	gold: 15,
	equipleft: [
		["Gaming set or musical instrument", "", ""],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["The inheritance", "", ""],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Inheritance",
	extra: [
		"Select an Inheritance",
		"Document such as a map, letter, or journal",
		"A trinket",
		"Article of clothing",
		"Piece of jewelry",
		"Arcane book or formulary",
		"Written story, song, poem, or secret",
		"Tattoo or other body marking",
	],
	toolProfs: [["A Gaming Set or Musical Instrument", 1]],
	languageProfs: [1],
	lifestyle: "wealthy",
};
BackgroundList["knight of the order"] = {
	regExpSearch: /^(?=.*knight)(?=.*order).*$/i,
	name: "Knight of the Order",
	source: [["S", 151]],
	skills: ["Persuasion"],
	skillstxt: "Persuasion and choose one from Arcana, History, Nature, and Religion",
	gold: 10,
	equipright: [
		["Traveler's clothes", "", 4],
		["Signet, banner, or seal of rank", "", ""],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Knightly Regard",
	extra: ["Name your Knightly Order"],
	toolProfs: [["A Gaming Set or Musical Instrument", 1]],
	languageProfs: [1],
	lifestyle: "comfortable",
};
BackgroundList["mercenary veteran"] = {
	regExpSearch: /^(?=.*mercenary)(?=.*(veteran|soldier)).*$/i,
	name: "Mercenary Veteran",
	source: [["S", 152]],
	skills: ["Athletics", "Persuasion"],
	gold: 10,
	equipright: [
		["Uniform of my company", "", 4],
		["Insignia of rank", "", ""],
		["Gaming set", "", ""],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Mercenary Life",
	extra: ["Name your Mercenary Company"],
	toolProfs: [["A Gaming Set", 1], "Vehicles (Land)"],
	lifestyle: "modest",
};
BackgroundList["urban bounty hunter"] = {
	regExpSearch: /^(?=.*urban)(?=.*bounty)(?=.*hunter).*$/i,
	name: "Urban Bounty Hunter",
	source: [["S", 153]],
	skills: "",
	skillstxt: "Choose two from Deception, Insight, Persuasion, and Stealth",
	gold: 20,
	equipright: [
		["Appropriate Clothes", "", 3],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Ear to the Ground",
	toolProfs: [["A Gaming Set, Instrument, or Thieves' Tools", 2]],
	lifestyle: "poor",
};
BackgroundList["uthgardt tribe member"] = {
	regExpSearch: /^(?=.*(uthgardt|barbarian|nomad|clan))(?=.*tribe)(?=.*member).*$/i,
	name: "Uthgardt Tribe Member",
	source: [["S", 153]],
	skills: ["Athletics", "Survival"],
	gold: 10,
	equipright: [
		["Traveler's clothes", "", 4],
		["Hunting trap", "", 25],
		["Totemic token or tattoos of tribal totem", "", ""],
		["Belt pouch (with coins)", "", 1],
	],
	feature: "Uthgardt Heritage",
	toolProfs: [["An Artisan's Tools or Musical Instrument", 1]],
	languageProfs: [1],
	lifestyle: "poor",
};
BackgroundList["waterdhavian noble"] = {
	regExpSearch: /^(?=.*(waterdhavian|waterdeep))(?=.*noble).*$/i,
	name: "Waterdhavian Noble",
	source: [["S", 154]],
	skills: ["History", "Persuasion"],
	gold: 20,
	equipleft: [
		["Scroll of pedigree", "", ""],
		["Skin of fine zzar or wine", "", 5], // weight based on waterskin
	],
	equipright: [
		["Fine clothes", "", 6],
		["Signet ring or brooch", "", ""],
		["Purse (with coins)", "", 1],
	],
	feature: "Kept in Style",
	toolProfs: [["A Gaming Set or Musical Instrument", 1]],
	languageProfs: [1],
	lifestyle: "wealthy",
};

// Background features
BackgroundFeatureList["court functionary"] = {
	description: "My knowledge of how bureaucracies function lets me gain access to the records and inner workings of any noble court or government I encounter. I know or can easily acquire the knowledge who the movers and shakers are, whom to go to for the favors I seek, and what the current intrigues of interest in the group are.",
	source: [["S", 147]],
};
BackgroundFeatureList["all eyes on you"] = {
	description: "My accent, mannerisms, figures of speech all mark me as foreign. Curious glances are directed my way wherever I go. A nuisance, but I also gain the friendly interest of the curious. I can parley this attention into access I might not otherwise have, for me and my companions. Nobles, scholars, merchants, and guilds, might be among the interested.",
	source: [["S", 149]],
};
BackgroundFeatureList["ear to the ground"] = {
	description: "I am in frequent contact with people in my chosen segment of society. These people might be associated with the criminal underworld, the rough-and-tumble folk of the streets, or members of high society. This connection comes in the form of a contact in any city I visit, a person who provides information about the people and places of the local area.",
	source: [["S", 153]],
};
BackgroundFeatureList["inheritance"] = {
	description: "The item I inherited has a special significance, history, power, and/or important value. When I begin my adventuring career, I can decide whether to tell my companions about it right away. Rather than attracting attention to myself, I could decide to keep it a secret until I learn more about what it means to me and what it can do for me.",
	source: [["S", 150]],
};
BackgroundFeatureList["kept in style"] = {
	description: "While I am in Waterdeep or elsewhere in the North my house sees to my everyday needs. My name and signet are sufficient to cover most of my expenses; the inns, taverns, and festhalls I frequent are glad to record my debt and send an accounting to my family's estate. This advantage enables me to take 2 gp of my daily lifestyle costs down to 0 gp.",
	source: [["S", 154]],
};
BackgroundFeatureList["knightly regard"] = {
	description: "I receive shelter and succor from members of my knightly order and its sympathizers. Religious knightly orders get aid from temples and communities of my deity. Civic order knights get help from the community they serve. Philosophical order knights can find help from those they have aided in pursuit of their ideals, and those who share those ideals.",
	source: [["S", 151]],
};
BackgroundFeatureList["library access"] = {
	description: "I have free access to most of the library I work at, though it might have repositories of lore that are too valuable, magical, or secret to permit anyone immediate access. I have a working knowledge of my cloister's personnel and bureaucracy, and I know how to navigate those connections. I am likely to gain preferential treatment at other libraries.",
	source: [["S", 146]],
};
BackgroundFeatureList["mercenary life"] = {
	description: "I know the mercenary life well. I am able to identify mercenary company emblems, and I know a little about any such company, including the leaders, reputation, and who hired them recently. I can find the locales where mercenaries abide anywhere, as long as I speak the language. My mercenary work between adventures affords me a comfortable lifestyle.",
	source: [["S", 152]],
};
BackgroundFeatureList["respect of the stout folk"] = {
	description: "No one esteems clan crafters quite so highly as dwarves do. I always have free room and board in any place where shield dwarves or gold dwarves dwell, and the individuals in such a settlement might vie among themselves to determine who can offer me (and possibly my compatriots) the finest accommodations and assistance.",
	source: [["S", 145]],
};
BackgroundFeatureList["safe haven"] = {
	description: "As a faction agent, I have access to a secret network of support and operatives who can provide assistance on my adventures. I know secret signs and passwords to identify such operatives, who can provide me with access to a hidden safe house, free room and board, or assistance in finding information. These agents never risk their lives or identity for me.",
	source: [["S", 147]],
};
BackgroundFeatureList["uthgardt heritage"] = {
	description: "I have an excellent knowledge of my tribe's territory, and surrounding terrain and natural resources. I am familiar enough with any wilderness area that I can find twice as much food and water as one normally would. I can call upon the hospitality of my people, and those allied, often including members of druid circles, nomadic elves, and priesthoods.",
	source: [["S", 154]],
};
BackgroundFeatureList["watcher's eye"] = {
	description: "My experience in enforcing the law, and dealing with lawbreakers, gives me a feel for local laws and criminals. I can easily find the local outpost of the watch, guards or a similar organization, and just as easily pick out the dens of criminal activity in a community. I am far more likely to be welcome in the former locations rather than the latter, however.",
	source: [["S", 145]],
};

// [dupl_start] Feat reprint from Elemental Evil Player's Companion
if (!FeatsList["svirfneblin magic"]) {
	FeatsList["svirfneblin magic"] = {
		name: "Svirfneblin Magic",
		source: [["E", 7], ["S", 115], ["MToF", 114]],
		prerequisite: "Being a Svirfneblin (Deep Gnome)",
		prereqeval: function (v) { return CurrentRace.known.indexOf("gnome") !== -1 && (CurrentRace.variant.indexOf("deep") !== -1 || CurrentRace.known.indexOf("deep") !== -1); },
		descriptionFull: [
			"You have inherited the innate spellcasting ability of your ancestors. This ability allows you to cast *Nondetection* on yourself at will, without needing a material component. You can also cast each of the following spells once with this ability: *Blindness/Deafness*, *Blur*, and *Disguise Self*. You regain the ability to cast these spells when you finish a long rest.",
			"Intelligence is your spellcasting ability for these spells, and you cast them at their lowest possible levels.",
		],
		description: "I can cast *Nondetection* on myself at will, without a Material component. I can also cast the spells *Blindness/Deafness*, *Blur*, and *Disguise Self* once each. I regain the ability to cast these spells when I finish a Long Rest. Intelligence is my spellcasting ability for these spells.",
		spellcastingBonus: [{
			name: "at will (self only)",
			spellcastingAbility: 4,
			spells: ["nondetection"],
			selection: ["nondetection"],
			firstCol: "atwill",
		}, {
			name: "1\xD7 Long Rest (self only)",
			spells: ["blindness/deafness", "blur", "disguise self"],
			selection: ["blindness/deafness", "blur", "disguise self"],
			firstCol: "oncelr",
			times: 3,
		}],
		spellChanges: {
			"nondetection": {
				range: "Self",
				components: "V,S",
				compMaterial: "",
				description: "I am hidden from all Divination magic",
				changes: "Using Svirfneblin Magic, I can cast *Nondetection* without a Material component, but only on myself.",
			},
		},
	};
} // dupl_end

// Spells
SpellsList["booming blade"] = {
	name: "Booming Blade",
	classes: ["artificer", "sorcerer", "warlock", "wizard"],
	source: [["T", 106], ["S", 142]],
	level: 0,
	school: "Evoc",
	time: "Act",
	range: "S:5-ft rad",
	components: "S,M\u0192",
	compMaterial: "A melee weapon worth at least 1 sp",
	duration: "1 round",
	description: "Melee wea atk with cast; hit: 0d8 Thunder dmg, if it moves next round +1d8; +1d8 at CL5, 11, \u0026 17",
	descriptionShorter: "melee wea atk with cast; hit: 0d8 Thunder dmg, if move next rnd +1d8; +1d8 CL 5/11/17 ",
	descriptionCantripDie: "Melee wea atk with cast; if hit: `CD-1`d8 Thunder dmg and if moves next round +`CD`d8 Thunder dmg",
	descriptionFull: [
		"You brandish the weapon used in the spell's casting and make a melee attack with it against one creature within 5 feet of you. On a hit, the target suffers the weapon attack's normal effects and then becomes sheathed in booming energy until the start of your next turn. If the target willingly moves 5 feet or more before then, the target takes 1d8 thunder damage, and the spell ends.",
		"This spell's damage increases when you reach certain levels. At 5th level, the melee attack deals an extra 1d8 thunder damage to the target on a hit, and the damage the target takes for moving increases to 2d8. Both damage rolls increase by 1d8 at 11th level (2d8 and 3d8) and again at 17th level (3d8 and 4d8).",
	],
	dynamicDamageBonus: {
		extraDmgGroupsSameType: /(next r(?:ou)?nd )((?:\+?\d+d?\d*)+)/i,
	},
};
SpellsList["green-flame blade"] = {
	name: "Green-Flame Blade",
	classes: ["artificer", "sorcerer", "warlock", "wizard"],
	source: [["T", 107], ["S", 143]],
	reqLoS: true,
	level: 0,
	school: "Evoc",
	time: "Act",
	range: "S:5-ft rad",
	components: "S,M\u0192",
	compMaterial: "A melee weapon worth at least 1 sp",
	duration: "Instantaneous",
	description: "Melee wea atk at cast; hit: 0d8 Fire dmg, 1 crea in 5 ft 0d8+spell mod Fire dmg; +1d8 CL5/11/17",
	descriptionShorter: "Melee wea atk; hit: 0d8 Fire dmg, 1 crea in 5 ft 0d8+spell mod Fire dmg; +1d8 CL5/11/17",
	descriptionCantripDie: "Melee wea atk with cast; if hit: `CD-1`d8 Fire dmg, 1 crea in 5 ft `CD-1`d8+spellcasting ability modifier Fire dmg",
	descriptionFull: [
		"You brandish the weapon used in the spell's casting and make a melee attack with it against one creature within 5 feet of you. On a hit, the target suffers the weapon attack's normal effects, and you can cause green fire to leap from the target to a different creature of your choice that you can see within 5 feet of it. The second creature takes fire damage equal to your spellcasting ability modifier.",
		"This spell's damage increases when you reach certain levels. At 5th level, the melee attack deals an extra 1d8 fire damage to the target on a hit, and the fire damage to the second creature increases to 1d8 + your spellcasting ability modifier. Both damage rolls increase by 1d8 at 11th level (2d8 and 2d8) and 17th level (3d8 and 3d8).",
	],
};
SpellsList["lightning lure"] = {
	name: "Lightning Lure",
	classes: ["artificer", "sorcerer", "warlock", "wizard"],
	source: [["T", 107], ["S", 143]],
	reqLoS: true,
	level: 0,
	school: "Evoc",
	time: "Act",
	range: "S:15-ft rad",
	components: "V",
	duration: "Instantaneous",
	save: "Str",
	description: "1 crea in 15 ft save or pulled 10 ft to me; if it ends in 5 ft, 1d8 Lightning dmg; +1d8 at CL 5/11/17",
	descriptionShorter: "1 crea in 15 ft save or pulled 10 ft to me; if end in 5 ft, 1d8 Lightn. dmg; +1d8 at CL 5/11/17",
	descriptionCantripDie: "1 crea I see save or pulled 10 ft to me; if it ends in 5 ft, `CD`d8 Lightning dmg",
	descriptionFull: [
		"You create a lash of lightning energy that strikes at one creature of your choice that you can see within 15 feet of you. The target must succeed on a Strength saving throw or be pulled up to 10 feet in a straight line toward you and then take 1d8 lightning damage if it is within 5 feet of you.",
		"This spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
	],
};
SpellsList["sword burst"] = {
	name: "Sword Burst",
	classes: ["artificer", "sorcerer", "warlock", "wizard"],
	source: [["T", 115], ["S", 143]],
	level: 0,
	school: "Conj",
	time: "Act",
	range: "S:5-ft rad",
	components: "V",
	duration: "Instantaneous",
	save: "Dex",
	description: "All crea in range save or 1d6 Force damage; +1d6 at CL 5, 11, and 17",
	descriptionCantripDie: "All crea in range save or `CD`d6 Force damage",
	descriptionFull: [
		"You create a momentary circle of spectral blades that sweep around you. All other creatures within 5 feet of you must succeed on a Dexterity saving throw or take 1d6 force damage.",
		"This spell's damage increases by 1d6 when you reach 5th level (2d6), 11th level (3d6), and 17th level (4d6).",
	],
};

WeaponsList["booming blade"] = {
	regExpSearch: /^(?=.*booming)(?=.*blade).*$/i,
	name: "Booming Blade",
	source: [["T", 106], ["S", 142]],
	list: "spell",
	ability: 6,
	type: "Cantrip",
	damage: ["Bd8/Cd8", "", "thunder"],
	range: "With melee wea",
	description: "First damage added to the attack; second to the target if it moves next round",
	abilitytodamage: false,
};
WeaponsList["green-flame blade"] = {
	regExpSearch: /^(?=.*green)(?=.*flame)(?=.*blade).*$/i,
	name: "Green-Flame Blade",
	source: [["T", 107], ["S", 143]],
	list: "spell",
	ability: 6,
	type: "Cantrip",
	damage: ["Bd8/Bd8", "", "fire"],
	range: "With melee wea",
	description: "First damage added to the attack; second to a target within 5 ft",
	abilitytodamage: true,
};
WeaponsList["lightning lure"] = {
	regExpSearch: /^(?=.*lightning)(?=.*lure).*$/i,
	name: "Lightning Lure",
	source: [["T", 107], ["S", 143]],
	list: "spell",
	ability: 5,
	type: "Cantrip",
	damage: ["C", 8, "lightning"],
	range: "15 ft",
	description: "Str save; success - nothing; fail - pulled 10 ft closer to me, only take damage if end within 5 ft of me",
	abilitytodamage: false,
	dc: true,
};
WeaponsList["sword burst"] = {
	regExpSearch: /^(?=.*sword)(?=.*burst).*$/i,
	name: "Sword Burst",
	source: [["T", 115], ["S", 143]],
	list: "spell",
	ability: 6,
	type: "Cantrip",
	damage: ["C", 6, "force"],
	range: "5-ft radius",
	description: "Dex save, success - no damage; all creatures in range",
	abilitytodamage: false,
	dc: true,
};
