var iFileName = "pub_20251209_EFA.js";
RequiredSheetVersion("24.2.1");
// This file adds material from Eberron: Forge of the Artificer to MPMB's Character Record Sheet for 5.5e

// Define the source
SourceList["EFA"] = {
	name: "Eberron: Forge of the Artificer",
	abbreviation: "EFA",
	group: "Campaign Sourcebooks",
	campaignSetting: "Eberron",
	url: "https://marketplace.dndbeyond.com/category/5147000",
	date: "2025/12/09",
};

// Classes
var EFA_artificer = {
	cantrips: levels.map(function (n) { return n < 10 ? 2 : n < 14 ? 3 : 4; }),
	spells: [2, 3, 4, 5, 6, 6, 7, 7, 9, 9, 10, 10, 11, 11, 12, 12, 14, 14, 15, 15],
	plansKnown: levels.map(function (n) {
		return n < 2 ? 0 : n < 6 ? 4 : n < 10 ? 5 : n < 14 ? 6 : n < 18 ? 7 : 8;
	}),
}
ClassList["artificer"] = {
	regExpSearch: /artificer/i,
	name: "Artificer",
	source: [["EFA", 7]],
	primaryAbility: "Intelligence",
	prereqs: "Intelligence 13",
	die: 8,
	improvements: [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5],
	saves: ["Con", "Int"],
	skillstxt: {
		primary: "Choose 2: Arcana, History, Investigation, Medicine, Nature, Perception, or Sleight of Hand.",
		secondary: "Choose 1: Arcana, History, Investigation, Medicine, Nature, Perception, or Sleight of Hand.",
	},
	toolProfs: {
		primary: [["Thieves' Tools", "Dex"], "Tinker's Tools", ["An Artisan's Tools", 1]],
		secondary: ["Tinker's Tools"],
	},
	armorProfs: {
		primary: [true, true, false, true],
		secondary: [true, true, false, true],
	},
	weaponProfs: {
		primary: [true, false],
	},
	startingEquipment: [{
		gold: 16,
		pack: "dungeoneer",
		equipleft: [
			["Thieves' tools", "", 1],
			["Tinker's tools", "", 10],
		],
		equipright: [
			["Studded leather armor", "", 13],
			["Dagger", "", 1],
		],
		equip1stPage: {
			armor: "Studded Leather",
			weapons: ["Dagger"],
		},
	}, {
		gold: 150,
	}],
	subclasses: ["Artificer Subclass", []],
	subclassGainedLevel: 3,
	abilitySave: 4,
	spellcastingFactor: 2,
	spellcastingKnown: {
		cantrips: EFA_artificer.cantrips,
		spells: "list",
		prepared: EFA_artificer.spells,
		cantripsPrepare: true,
	},
	spellcastingFactorRoundupMulti: true,
	features: {
		"_spellcasting": {
			name: "Spellcasting",
			source: [["EFA", 7]],
			minlevel: 1,
			description: desc("I can cast Artificer cantrips/spells, using Intelligence as my spellcasting ability. I must use Thieves' Tools or a set of Artisan's Tools I'm proficient with as a Spellcasting Focus for every Artificer spell/cantrip. After a Long Rest, I can change all my prepared spells and 1 cantrip."),
			descriptionFull: [
				"You have learned how to channel magical energy through objects. See the *Player's Handbook* for the rules on spellcasting. The information below details how you use those rules with Artificer spells, which appear in the Artificer spell list later in the class's description.",
				"***Tools Required***. You produce your Artificer spells through tools. You can use Thieves' Tools, Tinker's Tools, or another kind of Artisan's Tools with which you have proficiency as a Spellcasting Focus, and you must have one of those focuses in hand when you cast an Artificer spell (meaning the spell has an *M* component when you cast it).",
				"***Cantrips***. You know two Artificer cantrips of your choice. *Acid Splash* and *Prestidigitation* are recommended.",
				"Whenever you finish a Long Rest, you can replace one of your cantrips from this feature with another Artificer cantrip of your choice.",
				"When you reach Artificer levels 10 and 14, you learn another Artificer cantrip of your choice, as shown in the Cantrips column of the Artificer Features table.",
				"***Spell Slots***. The Artificer Features table shows how many spell slots you have to cast your level 1+ spells. You regain all expended slots when you finish a Long Rest.",
				"***Prepared Spells of Level 1+***. You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Artificer spells. *Cure Wounds* and *Grease* are recommended.",
				"The number of spells on your list increases as you gain Artificer levels, as shown in the Prepared Spells column of the Artificer Features table. Whenever that number increases, choose additional Artificer spells until the number of spells on your list matches the number on the table. The chosen spells must be of a level for which you have spell slots. For example, if you're a level 5 Artificer, your list of prepared spells can include six Artificer spells of levels 1 and 2 in any combination.",
				"If another Artificer feature gives you spells that you always have prepared, those don't count against the number of spells you can prepare with this feature, but those spells otherwise count as Artificer spells for you.",
				"***Changing Your Prepared Spells***. Whenever you finish a Long Rest, you can change your list of prepared spells, replacing any of the spells there with other Artificer spells for which you have spell slots.",
				"***Spellcasting Ability***. Intelligence is your spellcasting ability for your Artificer spells.",
			],
			additional: levels.map(function (n, idx) {
				var cantrips = EFA_artificer.cantrips[idx];
				var spells = EFA_artificer.spells[idx];
				return cantrips + " cantrips known \x26 " + spells + " spells to prepare";
			}),
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer" || spellObj.compMaterial !== SpellsList[spellKey].compMaterial || !classes.known.artificer) return;
						var artLvl = classes.known.artificer.level;
						var artSub = classes.known.artificer.subclass;
						var extraFocus = "";
						var magicItemFocus = "or a Wand or Weapon I created with Replicate Magic Item";
						if (artLvl >= 3 && artSub) {
							switch (artSub) {
								case "artificer-armorer":
									extraFocus = "my Arcane Armor, ";
									break;
								case "artificer-artillerist":
									extraFocus = artLvl >= 5 ? "my Arcane Firearm, " : "";
									break;
								case "artificer-battle smith":
									extraFocus = "a Weapon, ";
									magicItemFocus = magicItemFocus.replace(" or Weapon", "");
									break;
							}
						}
						spellObj.compMaterial = (spellObj.compMaterial ? spellObj.compMaterial + ".\n\nAlso a" : "A") + "lways requires my Artificer Spellcasting Focus: Thieves' Tools, a set of Artisan's Tools, " + extraFocus + magicItemFocus + ". I need to be proficient with the item to use it as a Spellcasting Focus.";
						if (GetFeatureChoice("classes", "artificer", "_spellcasting", true).indexOf("don't change component column on spell sheet") !== -1) {
							// do nothing if set to do so
						} else if (!spellObj.components) {
							spellObj.components = "M\u0192";
						} else if (spellObj.components.indexOf("M") === -1) {
							spellObj.components += ",M\u0192";
						} else if (/M([^\u0192\u2020]|$)/.test(spellObj.components)) {
							spellObj.components = spellObj.components.replace("M", "M\u0192");
						}
						return true;
					},
					"My Artificer spells always require me to use a Spellcasting Focus: Thieves' Tools, Tinker's Tools, Artisan's Tools I'm proficient with, or a Wand or Weapon I created with Replicate Magic Item.",
				],
			},
			extrachoices: ["Don't change component column on spell sheet"],
			extraname: "Artificer Spellcasting",
			"don't change component column on spell sheet": {
				name: "[Meta] Don't alter spell sheets",
				source: [["EFA", 7]],
				description: desc("The automation will not add M\u0192 to each Artificer spell on the generated spell sheets."),
			},
		},
		"tinker's magic": {
			name: "Tinker's Magic",
			source: [["EFA", 8]],
			minlevel: 1,
			description: levels.map(function (n) {
				return n >= 20 ? " (see third page)" : desc("I know *Mending*. As a Magic action, I can create an item with Tinker's Tools, see third page.");
			}),
			descriptionFull: [
				"You know the *Mending* cantrip.",
				"As a Magic action while holding Tinker's Tools, you can create one item in an unoccupied space within 5 feet of yourself, choosing the item from the following list:",
				[
					[],
					["Ball Bearings",    "Flask",      "", "Pouch"],
					["Basket",       "", "Grappling Hook", "Rope"],
					["Bedroll",      "", "Hunting Trap  ", "Sack"],
					["Bell",         "", "Jug",        "", "Shovel"],
					["Blanket",      "", "Lamp",       "", "Spikes, Iron"],
					["Block and Tackle", "Manacles",   "", "String"],
					["Bottle, Glass  ",  "Net",        "", "Tinderbox"],
					["Bucket",       "", "Oil",        "", "Torch"],
					["Caltrops",     "", "Paper",      "", "Vial"],
					["Candle",       "", "Parchment"],
					["Crowbar",      "", "Pole"],
				],
				"See the rules for the item in the *Player's Handbook*. The item lasts until you finish a Long Rest, at which point it vanishes.",
				"You can use this feature a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			usages: !typePF ? "Intelligence modifier per " : levels.map(function (n) {
				return "Intelligence " + (n >= 20 ? "mod" : "modifier") + " per ";
			}),
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			action: [["action", ""]],
			spellcastingBonus: [{
				name: "Tinker's Magic",
				spells: ["mending"],
				selection: ["mending"],
			}],
			"tinker's magic rules": {
				name: "Tinker's Magic",
				source: [["EFA", 8]],
				extraname: "Artificer 1",
				description: desc([
					"As a Magic action while holding Tinker's Tools, I can create one item in an empty space within 5 ft from the list below. It lasts until I finish a Long Rest. I also know the *Mending* cantrip.",
					[
						[],
						["  Ball Bearings",    "Caltrops",   "", "Manacles",   "", "Sack"],
						["  Basket",       "", "Candle",     "", "Net",        "", "Shovel"],
						["  Bedroll",      "", "Crowbar",    "", "Oil",        "", "Spikes, Iron"],
						["  Bell",         "", "Flask",      "", "Paper",      "", "String"],
						["  Blanket",      "", "Grappling Hook", "Parchment",  "", "Tinderbox"],
						["  Block and Tackle", "Hunting Trap  ", "Pole",       "", "Torch"],
						["  Bottle, Glass  ",  "Jug",        "", "Pouch",      "", "Vial"],
						["  Bucket",       "", "Lamp",       "", "Rope"],
					],
				]),
				additional: "Intelligence modifier per Long Rest",
			},
			autoSelectExtrachoices: [{ extrachoice: "tinker's magic rules" }],
		},
		"replicate magic item": {
			name: "Replicate Magic Item",
			source: [["EFA", 8]],
			minlevel: 2,
			description: levels.map(function (n) {
				return n >= 20 ? " (see third page)" : desc('Use "Choose Feature" to select plans. Whenever I gain an Artificer level, I can replace 1 plan.');
			}),
			descriptionFull: [
				"You have learned arcane plans that you use to make magic items.",
				"***Plans Known***. When you gain this feature, choose four plans to learn from the Magic Item Plans (Artificer Level 2+) table (see the *Dungeon Master's Guide* for the items' descriptions). *Bag of Holding*, *Cap of Water Breathing*, *Sending Stones*, and *Wand of the War Mage* are recommended. Whenever you gain an Artificer level, you can replace one of the plans you know with a new plan for which you qualify.",
				"You learn another plan of your choice when you reach certain Artificer levels, as shown in the Plans Known column of the Artificer Features table. When you choose a plan to learn, you choose it from any Magic Item Plans table for which you qualify; your qualification is based on your Artificer level.",
				"***Creating an Item***. When you finish a Long Rest, you can create one or two different magic items if you have Tinker's Tools in hand. Each item is based on one of the plans you know for this feature.",
				"If a created item requires Attunement, you can attune yourself to it the instant you create it. If you decide to attune to the item later, you must do so using the normal process for Attunement.",
				"When you reach certain Artificer levels specified in the Magic Items column of the Artificer Features table, the number of magic items you can create at the end of a Long Rest increases. Each item you create must be based on a different plan you know.",
				"You can't have more magic items from this feature than the number shown in the Magic Items column of the Artificer Features table for your level. If you try to exceed your maximum number of magic items for this feature, the oldest item vanishes, and then the new item appears.",
				"***Duration***. A magic item created by this feature functions as the normal magic item, except its magic isn't permanent; when you die, the magic item vanishes after 1d4 days. If you replace a plan you know with a new plan, any magic item created with the replaced plan immediately vanishes.",
				"If an item that you created with this feature is a container, such as a *Bag of Holding*, and it vanishes, its contents harmlessly appear in and around its space.",
				"***Spellcasting Focus***. You can use any Wand or Weapon created by this feature as a Spellcasting Focus in lieu of using a set of Artisan's Tools.",
				"\n#Magic Item Plans (Artificer Level 2+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Alchemy Jug*", "No"],
					["*Bag of Holding*", "No"],
					["*Cap of Water Breathing*", "No"],
					["Common magic item that isn't a Potion, a Scroll, or cursed\xB9", "Varies"],
					["*Goggles of Night*", "No"],
					["*Manifold Tool*", "Yes"],
					["*Repeating Shot*", "Yes"],
					["*Returning Weapon*", "No"],
					["*Rope of Climbing*", "No"],
					["*Sending Stones*", "No"],
					["*Shield, +1*", "No"],
					["*Wand of Magic Detection*", "No"],
					["*Wand of Secrets*", "No"],
					["*Wand of the War Mage, +1*", "Yes"],
					["*Weapon, +1*", "No"],
					["*Wraps of Unarmed Power, +1*", "No"],
				],
				"\xB9 You can learn this option multiple times and must select a different item each time; each item selected counts as a different plan.",
				"\n#Magic Item Plans (Artificer Level 6+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Armor, +1*", "No"],
					["*Boots of Elvenkind*", "No"],
					["*Boots of the Winding Path*", "Yes"],
					["*Cloak of Elvenkind*", "Yes"],
					["*Cloak of the Manta Ray*", "Yes"],
					["*Dazzling Weapon*", "Yes"],
					["*Eyes of Charming*", "Yes"],
					["*Eyes of Minute Seeing*", "No"],
					["*Gloves of Thievery*", "No"],
					["*Helm of Awareness*", "No"],
					["*Lantern of Revealing*", "No"],
					["*Mind Sharpener*", "Yes"],
					["*Necklace of Adaptation*", "Yes"],
					["*Pipes of Haunting*", "No"],
					["*Repulsion Shield*", "No"],
					["*Ring of Swimming*", "No"],
					["*Ring of Water Walking*", "No"],
					["*Sentinel Shield*", "No"],
					["*Spell-Refueling Ring*", "Yes"],
					["*Wand of Magic Missiles*", "No"],
					["*Wand of Web*", "Yes"],
					["*Weapon of Warning*", "Yes"],
				],
				"\n#Magic Item Plans (Artificer Level 10+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Armor of Resistance*", "Yes"],
					["*Dagger of Venom*", "No"],
					["*Elven Chain*", "No"],
					["*Ring of Feather Falling*", "Yes"],
					["*Ring of Jumping*", "Yes"],
					["*Ring of Mind Shielding*", "Yes"],
					["*Shield, +2*", "No"],
					["Uncommon Wondrous Item that isn't cursed\xB9", "Varies"],
					["*Wand of the War Mage, +2*", "Yes"],
					["*Weapon, +2*", "No"],
					["*Wraps of Unarmed Power, +2*", "No"],
				],
				"\xB9 You can learn this option multiple times and must select a different item each time; each item selected counts as a different plan.",
				"\n#Magic Item Plans (Artificer Level 14+)#",
				[
					["Magic Item Plan", "Attunement"],
					["*Armor, +2*", "No"],
					["*Arrow-Catching Shield*", "Yes"],
					["*Flame Tongue*", "Yes"],
					["Rare Wondrous Item that isn't cursed\xB9", "Varies"],
					["*Ring of Free Action*", "Yes"],
					["*Ring of Protection*", "Yes"],
					["*Ring of the Ram*", "Yes"],
				],
				"\xB9 You can learn this option multiple times and must select a different item each time; each item selected counts as a different plan.",
			],
			additional: levels.map(function (n, idx) {
				if (n < 2) return "";
				var plansKnown = EFA_artificer.plansKnown[idx];
				var maxItems = plansKnown - 2;
				var txt = n < 20 ? [" plans known; max ", " active items"] :
					[" plans; max ", " items"];
				return plansKnown + txt[0] + maxItems + txt[1];
			}),
			extraname: "Magic Item Plan",
			extrachoices: [], // filled with the magic item plans by the RunFunctionAtEnd below the class
			extraTimes: EFA_artificer.plansKnown,
			"replicate magic item rules": {
				name: "Replicate Magic Item",
				extraname: "Artificer 2",
				source: [["EFA", 8]],
				description: levels.map(function (n, idx) {
					var plansKnown = EFA_artificer.plansKnown[idx];
					var maxItems = plansKnown - 2;
					var txt = [
						"When I finish a Long Rest, I can use Tinker's Tools to create **" + maxItems + " different magic items** from the **" + plansKnown + " plans** I know. If I exceed the max, the oldest vanishes. I can attune to an item as I create it.",
						"Items vanish 1d4 days after I die or instantly if I replace its plan. The contents of a vanishing container appear harmlessly. I can use a Wand or Weapon I created as a Spellcasting Focus.",
					];
					return desc(txt);
				}),
				additional: levels.map(function (n, idx) {
					if (n < 2) return "";
					var plansKnown = EFA_artificer.plansKnown[idx];
					var maxItems = plansKnown - 2;
					return plansKnown + " plans known; max " + maxItems + " active items";
				}),
			},
			autoSelectExtrachoices: [{ extrachoice: "replicate magic item rules" }],
		},
		"subclassfeature3": {
			name: "Artificer Subclass",
			source: [["EFA", 10]],
			minlevel: 3,
			description: desc('Choose an Artificer Subclass using the "Class" button/bookmark or type its name into the "Class" field.'),
			descriptionFull: "You gain an Artificer subclass of your choice. The Alchemist, Armorer, Artillerist, Battle Smith, and Cartographer subclasses are detailed after this class's description. A subclass is a specialization that grants you features at certain Artificer levels. For the rest of your career, you gain each of your subclass's features that are of your Artificer level or lower.",
		},
		"magic item tinker": {
			name: "Magic Item Tinker",
			source: [["EFA", 10]],
			minlevel: 6,
			description: " [Replicate Magic Item touched within 5 ft]" + desc([
				" \u2022 ***Charge***. As a Bonus Action, I can use a spell slot to recharge the item, 1 charge" + (typePF ? " per " : "/") + "slot level.",
				" \u2022 ***Drain (1/LR)***. As a Bonus Action, I can have the item vanish to gain a spell slot; level 1 slot if Common, level 2 if Uncommon or Rare. This slot vanishes when I finish a Long Rest.",
				" \u2022 ***Transmute (1/LR)***. As a Magic action, I can change the item into another plan I know.",
			]),
			descriptionFull: [
				"Your Replicate Magic Item feature gains the following options.",
				"***Charge Magic Item***. As a Bonus Action, you can touch a magic item within 5 feet of yourself that you created with Replicate Magic Item and that uses charges. You expend a level 1+ spell slot and recharge the item. The number of charges the item regains is equal to the level of spell slot expended.",
				"***Drain Magic Item***. As a Bonus Action, you can touch a magic item within 5 feet of yourself that you created with Replicate Magic Item and cause the item to vanish, converting its magical energy into a spell slot. The slot is level 1 if the item is Common or level 2 if the item is Uncommon or Rare. Once you use this feature, you can't do so again until you finish a Long Rest. Any spell slot you create with this feature vanishes when you finish a Long Rest.",
				"***Transmute Magic Item***. As a Magic action, you can touch one magic item within 5 feet of yourself that you created with Replicate Magic Item and transform it into a different magic item. The resulting item must be based on a magic item plan you know. Once you use this feature, you can't do so again until you finish a Long Rest.",
			],
			action: [
				["bonus action", "Charge Magic Item"],
				["bonus action", "Drain Magic Item"],
				["action", "Transmute Magic Item"],
			],
			extraLimitedFeatures: [{
				name: "Drain Magic Item",
				usages: 1,
				recovery: "Long Rest",
			}, {
				name: "Transmute Magic Item",
				usages: 1,
				recovery: "Long Rest",
			}],
		},
		"flash of genius": { // includes Advanced Artifice and Soul of Artifice
			name: "Flash of Genius",
			source: [["EFA", 10]],
			minlevel: 7,
			description: levels.map(function (n) {
				var save = n < 20 || typePF ? "saving throw" : "save";
				var can = n < 14 ? " can" : "";
				var intMod = n < 20 ? "Intelligence modifier" : "Int mod";
				var theRoll = n < 20 ? "the roll." : "it."
				var txt = "As a Reaction when I or a creature I" + can + " see within 30 ft fails a " + save + " or ability check, I can add my " + intMod + " (min +1) to " + theRoll;
				if (n >= 20) {
					var shortRest = typePF ? "Short Rest" : "SR";
					txt += " After a " + shortRest + ", I regain 1 use or all if attuned to a magic item.";
				} else if (n >= 14) {
					txt += " I regain one use after a Short Rest.";
				}
				return desc(txt);
			}),
			descriptionFull: [
				"When you or a creature you can see within 30 feet of you fails an ability check or a saving throw, you can take a Reaction to add a bonus to the roll, potentially causing it to succeed. The bonus equals your Intelligence modifier (minimum of +1).",
				"You can take this Reaction a number of times equal to your Intelligence modifier (minimum of once). You regain all expended uses when you finish a Long Rest.",
			],
			usages: levels.map(function (n) {
				return (n < 14 && typePF) || (n < 20 && !typePF) ? "Intelligence modifier per " : "Int mod per ";
			}),
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: !typePF ? "Long Rest" : levels.map(function (n) {
				return n < 20 ? "Long Rest" : "LR";
			}),
			additional: levels.map(function (n) {
				return n < 14 ? "" : n < 20 ? "regain 1/SR" : "SR: regain 1/all if attuned";
			}),
			action: [["reaction", ""]],
		},
		"magic item adept": { // includes Advanced Artifice and Magic Item Master
			name: "Magic Item Adept",
			source: [["EFA", 10]],
			minlevel: 10,
			description: levels.map(function (n) {
				var attunedItems = n < 10 ? 3 : n < 14 ? 4 : n < 18 ? 5 : 6;
				return " [I can attune to up to **" + attunedItems + "** magic items]";
			}),
			descriptionFull: "You can now attune to up to four magic items at once.",
		},
		"spell-storing item": {
			name: "Spell-Storing Item",
			source: [["EFA", 11]],
			minlevel: 11,
			description: desc([
				"When I finish a Long Rest, I can touch a Simple or Martial weapon or my Spellcasting Focus to store in it a level 1-3 Artificer spell that has a casting time of an action and consumes no Material component; I needn't have it prepared. The spell vanishes if I do this again.",
				"As a Magic action while holding the object, a creature can produce the spell's effect from it, using my spellcasting ability. If the spell requires Concentration, the creature must do so.",
			]),
			descriptionFull: [
				"Whenever you finish a Long Rest, you can touch one Simple or Martial weapon or one item that you can use as a Spellcasting Focus, and you store a spell in it, choosing a level 1, 2, or 3 Artificer spell that has a casting time of an action and doesn't require a Material component that is consumed by the spell (you needn't have the spell prepared).",
				"While holding the object, a creature can take a Magic action to produce the spell's effect from it, using your spellcasting ability modifier. If the spell requires Concentration, the creature must concentrate. Once a creature has used the object to produce the spell's effect, the object can't be used this way again until the start of the creature's next turn.",
				"The spell stays in the object until it's been used a number of times equal to twice your Intelligence modifier (minimum of twice) or until you use this feature again to store a spell in an object.",
			],
			additional: "cast stored spell",
			usages: "2\xD7 Int mod per ",
			usagescalc: "event.value = Math.max(2, Number(What('Int Mod')) * 2);",
			recovery: typePF ? "LR" : "Long Rest",
		},
		/*
		"advanced artifice": {
			name: "Advanced Artifice",
			source: [["EFA", 11]],
			minlevel: 14,
			descriptionFull: [
				"You gain the following benefits.",
				"***Magic Item Savant***. You can now attune to up to five magic items at once.",
				"***Refreshed Genius***. When you finish a Short Rest, you regain one expended use of your Flash of Genius feature.",
			],
		},
		"magic item master": {
			name: "Magic Item Master",
			source: [["EFA", 11]],
			minlevel: 18,
			descriptionFull: "You can now attune to up to six magic items at once.",
		},
		*/
		"soul of artifice": {
			name: "Soul of Artifice",
			source: [["EFA", 11]],
			minlevel: 20,
			description: " [also improves Flash of Genius]" + desc(
				"When I'm reduced to 0 HP but not killed outright, I can disintegrate Uncommon and Rare items I created with Replicate Magic Item to instead have 20 HP per disintegrated item."
			),
			descriptionFull: [
				"You have developed a mystical connection to your magic items, which you can draw on for aid. You gain the following benefits.",
				"***Cheat Death***. If you're reduced to 0 Hit Points but not killed outright, you can disintegrate any number of Uncommon or Rare magic items created by your Replicate Magic Item feature. If you do so, your Hit Points instead change to a number equal to 20 times the number of magic items disintegrated.",
				"***Magical Guidance***. When you finish a Short Rest, you regain all expended uses of your Flash of Genius if you have Attunement to at least one magic item.",
			],
		},
	},
};
// Add the Magic Item Plans tables as options of Replicate Magic Item (after the 2014 TCoE Infuse Item pattern)
RunFunctionAtEnd(function () {
	var theObj = ClassList.artificer.features["replicate magic item"];
	var addPlan = function (sKey, iLvl, sChoice, sSubmenu) {
		var oMI = MagicItemsList[sKey];
		if (!oMI) return;
		if (sChoice) {
			if (!oMI[sChoice]) return;
			oMI = {
				name: oMI[sChoice].name ? oMI[sChoice].name : oMI.name + " [" + sChoice.capitalize() + "]",
				source: oMI[sChoice].source ? oMI[sChoice].source : oMI.source,
				attunement: oMI[sChoice].attunement !== undefined ? oMI[sChoice].attunement : oMI.attunement,
			};
		}
		var sPlanLC = oMI.name.toLowerCase();
		if (theObj[sPlanLC]) return;
		theObj[sPlanLC] = {
			name: oMI.name,
			description: "",
			source: oMI.source,
			minlevel: iLvl > 2 ? iLvl : undefined,
			magicitemsAdd: [oMI.name],
			additional: !oMI.attunement ? undefined : oMI.name.length > 40 ? undefined : oMI.name.length > 28 ? "attunement" : "requires attunement",
			submenu: sSubmenu ? sSubmenu + " [" + getLetterRange(oMI.name, ["A-F", "G-Q", "R-Z"]) + "]" : "Artificer level " + (" " + iLvl).slice(-2) + "+",
		};
		theObj.extrachoices.push(oMI.name);
	};
	// The named plans of the Magic Item Plans tables
	var aPlans = [
		// Artificer level 2+
		["alchemy jug", 2],
		["bag of holding", 2],
		["cap of water breathing", 2],
		["goggles of night", 2],
		["manifold tool", 2],
		["repeating shot", 2],
		["returning weapon", 2],
		["rope of climbing", 2],
		["sending stones", 2],
		["shield", 2, "+1 shield (uncommon)"],
		["wand of magic detection", 2],
		["wand of secrets", 2],
		["wand of the war mage", 2, "+1 wand of the war mage (uncommon)"],
		["weapon", 2, "+1 weapon (uncommon)"],
		["wraps of unarmed power", 2, "+1 wraps of unarmed power (uncommon)"],
		// Artificer level 6+
		["armor", 6, "+1 armor (rare)"],
		["boots of elvenkind", 6],
		["boots of the winding path", 6],
		["cloak of elvenkind", 6],
		["cloak of the manta ray", 6],
		["dazzling weapon", 6],
		["eyes of charming", 6],
		["eyes of minute seeing", 6],
		["gloves of thievery", 6],
		["helm of awareness", 6],
		["lantern of revealing", 6],
		["mind sharpener", 6],
		["necklace of adaptation", 6],
		["pipes of haunting", 6],
		["repulsion shield", 6],
		["ring of swimming", 6],
		["ring of water walking", 6],
		["sentinel shield", 6],
		["spell-refueling ring", 6],
		["wand of magic missiles", 6],
		["wand of web", 6],
		["weapon of warning", 6],
		// Artificer level 10+
		["armor of resistance", 10],
		["dagger of venom", 10],
		["elven chain", 10],
		["ring of feather falling", 10],
		["ring of jumping", 10],
		["ring of mind shielding", 10],
		["shield", 10, "+2 shield (rare)"],
		["wand of the war mage", 10, "+2 wand of the war mage (rare)"],
		["weapon", 10, "+2 weapon (rare)"],
		["wraps of unarmed power", 10, "+2 wraps of unarmed power (rare)"],
		// Artificer level 14+
		["armor", 14, "+2 armor (very rare)"],
		["arrow-catching shield", 14],
		["flame tongue", 14],
		["ring of free action", 14],
		["ring of protection", 14],
		["ring of the ram", 14],
	];
	for (var i = 0; i < aPlans.length; i++) {
		addPlan(aPlans[i][0], aPlans[i][1], aPlans[i][2]);
	}
	// The generic plans: a Common magic item that isn't a Potion, a Scroll, or cursed (level 2), an Uncommon Wondrous Item that isn't cursed (level 10), and a Rare Wondrous Item that isn't cursed (level 14)
	var aGeneric = [
		[/\bcommon\b/i, 2, false, "Artificer level  2+, Common items"],
		[/\buncommon\b/i, 10, true, "Artificer level 10+, Uncommon Wondrous Items"],
		[/^(?!.*very)(?=.*rare).*$/i, 14, true, "Artificer level 14+, Rare Wondrous Items"],
	];
	var testMI = function (oMI, oParent, aGen) {
		var sType = oMI.type ? oMI.type : oParent.type;
		var sRarity = oMI.rarity ? oMI.rarity : oParent.rarity;
		if (!sType || !sRarity || !aGen[0].test(sRarity) || oMI.cursed || oParent.cursed) return false;
		return aGen[2] ? /wondrous/i.test(sType) : !/potion|scroll/i.test(sType);
	};
	for (var mi in MagicItemsList) {
		var aMI = MagicItemsList[mi];
		for (var g = 0; g < aGeneric.length; g++) {
			if (!aMI.rarity && aMI.choices) {
				// only look at the choices if the main object has no rarity (i.e. the choices have different rarities)
				for (var c = 0; c < aMI.choices.length; c++) {
					var choiceNmLC = aMI.choices[c].toLowerCase();
					if (aMI[choiceNmLC] && testMI(aMI[choiceNmLC], aMI, aGeneric[g])) {
						addPlan(mi, aGeneric[g][1], choiceNmLC, aGeneric[g][3]);
					}
				}
			} else if (testMI(aMI, aMI, aGeneric[g])) {
				addPlan(mi, aGeneric[g][1], false, aGeneric[g][3]);
			}
		}
	}
});

// Subclasses
AddSubClass("artificer", "alchemist", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*alchemist).*$/i,
	subname: "Alchemist",
	source: [["EFA", 12]],
	fullname: "Alchemist",
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 12]],
			minlevel: 3,
			description: " [crafting potions takes me half the time]" + desc("Alchemist's Supplies and Herbalism Kit proficiency (other Artisan's Tools if already prof" + (typePF ? "icient" : "") + ")."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Tool Proficiency***. You gain proficiency with Alchemist's Supplies and the Herbalism Kit. If you already have one of these proficiencies, you gain proficiency with one other type of Artisan's Tools of your choice (or with two other types if you have both).",
				"***Potion Crafting***. When you brew a potion using the crafting rules in the *Dungeon Master's Guide*, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["healing word", "ray of sickness", "flaming sphere", "melf's acid arrow", "gaseous form", "mass healing word", "death ward", "vitriolic sphere", "cloudkill", "raise dead"],
			toolProfs: ["Alchemist's Supplies", "Herbalism Kit"],
		},
		/*
		"subclassfeature3.1": {
			name: "Alchemist Spells",
			source: [["EFA", 13]],
			minlevel: 3,
			descriptionFull: [
				"When you reach an Artificer level specified in the Alchemist Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Healing Word*, *Ray of Sickness*"],
					["5", "*Flaming Sphere*, *Melf's Acid Arrow*"],
					["9", "*Gaseous Form*, *Mass Healing Word*"],
					["13", "*Death Ward*, *Vitriolic Sphere*"],
					["17", "*Cloudkill*, *Raise Dead*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Experimental Elixir",
			source: [["EFA", 13]],
			minlevel: 3,
			description: levels.map(function (n) {
				var elixers = n < 5 ? 2 : n < 9 ? 3 : n < 15 ? 4 : 5;
				var i = n < 9 ? 0 : n < 15 ? 1 : 2;
				var d8s = [2, 3, 4][i];
				var speed = [10, 15, 20][i];
				var time3 = ["10 min", "1 hour", "8 hours"][i];
				var time4 = ["1 min", "10 min", "1 hour"][i];
				var fly = [10, 20, 30][i];
				var txt = [
					"After a Long Rest, I can create **" + elixers + "** random elixirs. As a Magic action, I can use a spell slot to create 1 chosen elixir. Both ways require holding Alchemist's Supplies. Elixirs last until I finish a " + (typePF ? "Long Rest" : "LR") + ". As a Bonus Action, a creature can drink one or give it to another within 5 ft.",
					[
						"", // no table header
						[
							"   **1 Healing**. Heals " + d8s + "d8 + my Int mod HP.",
							"**4 Boldness**. +1d4 to " + (typePF ? "attacks/saves" : "atk/save") + " for " + time4 + ".",
						],
						[
							"   **2 Swiftness**. +" + speed + " ft Speed for 1 hour.",
							"**5 Flight**. " + fly + " ft Fly Speed for 10 min.",
						],
						[
							"   **3 Resilience**. +1 AC for " + time3 + ".",
							"", // extra tab needed
							"**6**. I choose one of the other effects.",
						],
					],
				];
				return txt;
			}),
			descriptionFull: [
				"Whenever you finish a Long Rest while holding Alchemist's Supplies, you can use that tool to magically produce two elixirs. For each elixir, roll on the Experimental Elixir table for the elixir's effect, which is triggered when someone drinks the elixir. The elixir appears in a vial, and the vial vanishes when the elixir is drunk or poured out. If any elixir remains when you finish a Long Rest, the elixir and its vial vanish.",
				"***Drinking an Elixir***. As a Bonus Action, a creature can drink the elixir or administer it to another creature within 5 feet of itself.",
				"***Creating Additional Elixirs***. As a Magic action while holding Alchemist's Supplies, you can expend one spell slot to create another elixir. When you do so, you choose its effect from the Experimental Elixir table rather than rolling.",
				"When you reach certain Artificer levels, you can make an additional elixir at the end of each Long Rest: a total of three at level 5, four at level 9, and five at level 15.",
				[
					["1d6", "Effect"],
					["1", "**Healing**. The drinker regains a number of Hit Points equal to 2d8 plus your Intelligence modifier. The number of Hit Points restored increases by 1d8 when you reach Artificer levels 9 (3d8) and 15 (4d8)."],
					["2", "**Swiftness**. The drinker's Speed increases by 10 feet for 1 hour. This bonus increases when you reach Artificer levels 9 (15 feet) and 15 (20 feet)."],
					["3", "**Resilience**. The drinker gains a +1 bonus to AC for 10 minutes. The duration increases when you reach Artificer levels 9 (1 hour) and 15 (8 hours)."],
					["4", "**Boldness**. The drinker can roll 1d4 and add the number rolled to every attack roll and saving throw they make for the next minute. The duration increases when you reach Artificer levels 9 (10 minutes) and 15 (1 hour)."],
					["5", "**Flight**. The drinker gains a Fly Speed of 10 feet for 10 minutes. The Fly Speed increases when you reach Artificer levels 9 (20 feet) and 15 (30 feet)."],
					["6", "You determine the elixir's effect by choosing one of the other rows in this table."],
				],
			],
			action: [
				["bonus action", "Drink/Administer Elixir"],
				["action", " (create)"],
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : (n < 5 ? 2 : n < 9 ? 3 : n < 15 ? 4 : 5) + " elixirs per Long Rest";
			}),
			toNotesPage: [{
				name: "Experimental Elixir",
				origin: "Alchemist 3",
				useDescriptionFull: function (str) {
					return str.replace(/([\r\n])(\d\t)/g, "$1  $2");
				},
			}],
		},
		"subclassfeature5": {
			name: "Alchemical Savant",
			source: [["EFA", 14]],
			minlevel: 5,
			description: desc("When I cast a spell using Alchemist's Supplies as my Spellcasting Focus, I can add my Int mod (min +1) to one roll of it that restores HP or deals Acid, Fire, or Poison damage."),
			descriptionFull: "Whenever you cast a spell using your Alchemist's Supplies as the Spellcasting Focus, you gain a bonus to one roll of the spell. That roll must restore Hit Points or be a damage roll that deals Acid, Fire, or Poison damage. The bonus equals your Intelligence modifier (minimum bonus of +1).",
			calcChanges: {
				atkCalc: [
					function (fields, v, output) {
						if (v.thisWeapon[3] && /\bartificer\b/.test(v.thisWeapon[4]) && /acid|fire|poison/i.test(fields.Damage_Type)) {
							output.extraDmg += Math.max(Number(What("Int Mod")), 1);
						}
					},
					"Artificer spells that deal Acid, Fire, or Poison damage that I cast using Alchemist's Supplies as my Spellcasting Focus get my Intelligence modifier (min 1) added to one damage roll.",
				],
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer") return;
						var toAdd = Math.max(Number(What("Int Mod")), 1);
						if (genericSpellDmgEdit(spellKey, spellObj, "acid|fire|poison", toAdd, true, true) || genericSpellDmgEdit(spellKey, spellObj, "heal", toAdd, true, true)) {
							return true;
						}
					},
					"Artificer spells I cast using Alchemist's Supplies as my Spellcasting Focus get my Intelligence modifier (min 1) added to one roll that restores Hit Points or deals Acid, Fire, or Poison damage.",
				],
			},
		},
		"subclassfeature9": {
			name: "Restorative Reagents",
			source: [["EFA", 14]],
			minlevel: 9,
			description: desc("I can cast *Lesser Restoration* without a spell slot if I use Alchemist's Supplies as a Spell Focus."),
			descriptionFull: "You can cast *Lesser Restoration* without expending a spell slot and without preparing the spell, provided you use Alchemist's Supplies as the Spellcasting Focus. You can do so a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			usages: "Intelligence modifier per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			limfeaname: "Restorative Reagents (Lesser Restoration)",
			spellcastingBonus: [{
				name: "Restorative Reagents",
				spells: ["lesser restoration"],
				selection: ["lesser restoration"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"lesser restoration": {
					components: "V,S,M\u0192",
					compMaterial: "Requires using Alchemist's Supplies as a Spellcasting Focus",
					changes: "With Restorative Reagents, I can cast this spell my Intelligence modifier (min 1) times per Long Rest without a spell slot or preparing it, if I use Alchemist's Supplies as my Spellcasting Focus.",
					affectsDuplicates: "bonus",
				},
			},
		},
		"subclassfeature15": {
			name: "Chemical Mastery",
			source: [["EFA", 14]],
			minlevel: 15,
			description: desc([
				"I have Resistance to Acid and Poison damage and Immunity to being Poisoned.",
				"Once per turn when I cast an Artificer spell that deals Acid, Fire, or Poison damage, I can deal +2d8 Force damage to one target. Once per Long Rest, I can cast *Tasha's Bubbling Cauldron* without a spell slot if I use Alchemist's Supplies as a Spellcasting Focus.",
			]),
			descriptionFull: [
				"You gain the following benefits.",
				"***Alchemical Eruption***. When you cast an Artificer spell that deals Acid, Fire, or Poison damage to a target, you can also deal 2d8 Force damage to that target. You can use this benefit only once on each of your turns.",
				"***Chemical Resistance***. You gain Resistance to Acid damage and Poison damage. You also gain Immunity to the Poisoned condition.",
				"***Conjured Cauldron***. You can cast *Tasha's Bubbling Cauldron* without expending a spell slot, without preparing the spell, and without Material components, provided you use Alchemist's Supplies as the Spellcasting Focus. Once you use this feature, you can't use it again until you finish a Long Rest.",
			],
			spellcastingBonus: [{
				name: "Chemical Mastery",
				spells: ["tasha's bubbling cauldron"],
				selection: ["tasha's bubbling cauldron"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"tasha's bubbling cauldron": {
					components: "V,S,M\u0192",
					compMaterial: "Requires using Alchemist's Supplies as a Spellcasting Focus",
					changes: "With Chemical Mastery, I can cast this spell once per Long Rest without a spell slot, preparing it, or Material components, if I use Alchemist's Supplies as my Spellcasting Focus.",
					affectsDuplicates: "bonus",
				},
			},
			dmgres: ["Acid", "Poison"],
			savetxt: { immune: ["Poisoned"] },
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.thisWeapon[3] && /\bartificer\b/.test(v.thisWeapon[4]) && /acid|fire|poison/i.test(fields.Damage_Type)) {
							fields.Description += (fields.Description ? "; " : "") + "Once per turn +2d8 Force dmg";
						}
					},
					"Once per turn when I cast an Artificer spell that deals Acid, Fire, or Poison damage to a target, I can also deal 2d8 Force damage to that target.",
				],
			},
		},
	},
}, true);
AddSubClass("artificer", "armorer", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*armorer).*$/i,
	subname: "Armorer",
	source: [["EFA", 14]],
	fullname: "Armorer",
	attacks: [1, 1, 1, 1, 2],
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 14]],
			minlevel: 3,
			description: " [crafting armor takes me half the time]" + desc("Heavy armor training and Smith's Tools proficiency (other Artisan's Tools if already prof" + (typePF ? "icient" : "") + ")."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Armor Training***. You gain training with Heavy armor.",
				"***Tool Proficiency***. You gain proficiency with Smith's Tools. If you already have this tool proficiency, you gain proficiency with one other type of Artisan's Tools of your choice.",
				"***Armor Crafting***. When you craft nonmagical or magic armor, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["magic missile", "thunderwave", "mirror image", "shatter", "hypnotic pattern", "lightning bolt", "fire shield", "greater invisibility", "passwall", "wall of force"],
			armorProfs: [false, false, true, false],
			toolProfs: ["Smith's Tools"],
		},
		/*
		"subclassfeature3.1": {
			name: "Armorer Spells",
			source: [["EFA", 15]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Armorer Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Magic Missile*, *Thunderwave*"],
					["5", "*Mirror Image*, *Shatter*"],
					["9", "*Hypnotic Pattern*, *Lightning Bolt*"],
					["13", "*Fire Shield*, *Greater Invisibility*"],
					["17", "*Passwall*, *Wall of Force*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Arcane Armor",
			source: [["EFA", 15]],
			minlevel: 3,
			description: desc("As a Magic action, I can use Smith's Tools to turn armor I wear into Arcane Armor that has no Strength requirement, can't be removed against my will, and I can use as a Spellcasting Focus for Artificer spells. As a Utilize action, I can don or doff it. After I finish a Short Rest, I can use Smith's Tools to change its model. Each has a weapon that I can use with " + (typePF ? "Intelligence." : "Int.")),
			descriptionFull: [
				"As a Magic action while you have Smith's Tools in hand, you can turn a suit of armor you are wearing into Arcane Armor. The armor continues to be Arcane Armor until you don another suit of armor or you die.",
				"You gain the following benefits while wearing your Arcane Armor.",
				"***No Strength Requirement***. If the armor normally has a Strength requirement, the Arcane Armor lacks this requirement for you.",
				"***Quick Don and Doff***. You can don or doff the armor as a Utilize action. The armor can't be removed against your will.",
				"***Spellcasting Focus***. You can use the Arcane Armor as a Spellcasting Focus for your Artificer spells.",
				"\n#Armor Model#",
				"You can customize your Arcane Armor. When you do so, choose one of the following armor models: Dreadnaught, Guardian, or Infiltrator. The model you choose gives you special benefits while you wear it.",
				"Each model includes a special weapon. When you attack with that weapon, you can add your Intelligence modifier, instead of your Strength or Dexterity modifier, to the attack and damage rolls.",
				"You can change the armor's model whenever you finish a Short or Long Rest if you have Smith's Tools in hand.",
			],
			action: [["action", " (create/don/doff)"]],
		},
		"subclassfeature3.2": { // includes Perfected Armor
			name: "Dreadnaught Armor Model",
			source: [["EFA", 15]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = n < 15 ? [
					"***Giant Stature***. As a Bonus Action, I can enlarge my armor for 1 min to gain +5 ft reach and become Large if there is enough space.",
					"***Force Demolisher***. Push or pull smaller creatures hit up to 10 ft straight away/toward me.",
				] :
					"***Giant Stature***. As a Bonus Action, I can enlarge my armor for 1 min to gain +10 ft reach, grow up to Huge if there's space, and get Adv on " + (typePF ? "Strength saves and" : "Str saves \x26") + " checks. Has ***Force Demolisher***.";
				return desc(txt);
			}),
			descriptionFull: [
				"***Dreadnaught***. You design your armor to become a towering juggernaut in battle. It has the following features:",
				" **\u2022 Force Demolisher**. An arcane wrecking ball or sledgehammer projects from your armor. The demolisher counts as a Simple Melee weapon with the Reach property, and it deals 1d10 Force damage on a hit. If you hit a creature that is at least one size smaller than you with the demolisher, you can push the creature up to 10 feet straight away from yourself or pull the creature up to 10 feet toward yourself.",
				" **\u2022 Giant Stature**. As a Bonus Action, you transform and enlarge your armor for 1 minute. For the duration, your reach increases by 5 feet, and if you are smaller than Large, you become Large, along with anything you are wearing. If there isn't enough room for you to increase your size, your size doesn't change. You can use this Bonus Action a number of times equal to your Intelligence modifier (minimum of once). You regain all expended uses when you finish a Long Rest.",
			],
			limfeaname: "Dreadnaught Armor (Giant Stature)",
			usages: "Giant Stature, Int mod per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: typePF ? "LR" : "Long Rest",
			action: [["bonus action", ""]],
			weaponOptions: [{
				regExpSearch: /^(?=.*force)(?=.*demolisher).*$/i,
				name: "Force Demolisher",
				source: [["EFA", 15]],
				ability: 4,
				type: "Simple",
				damage: [1, 10, "force"],
				range: "Melee",
				description: "Reach; Push or pull smaller creature 10 ft",
				abilitytodamage: true,
				efaArcaneArmorDamageUpgrade: "2d6",
				selectNow: true,
			}],
		},
		"subclassfeature3.3": { // includes Perfected Armor
			name: "Guardian Armor Model",
			source: [["EFA", 15]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = n < 15 ? [
					"***Defensive Field***. As a Bonus Action while Bloodied, I can gain " + n + " Temporary Hit Points (equal to my Artificer level) that last until I doff the armor.",
					"***Thunder Pulse***. Creatures hit get Disadv to attack others than me until my next turn starts.",
				] :
					"***Defensive Field***. As a Bonus Action while Bloodied, I can gain " + n + " Temp HP (Artificer level) until I doff the armor. ***Pull***. As a Reaction when a \u2264Huge creature I can see ends its turn within 30 ft, I can have it make a Str save or be pulled up to 25 ft toward me and, if it's then within 5 ft, can make a melee weapon attack against it. Has ***Thunder Pulse*** weapon.";
				return desc(txt);
			}),
			descriptionFull: [
				"***Guardian***. You design your armor to be in the front line of conflict. It has the following features:",
				" **\u2022 Thunder Pulse**. You can discharge concussive blasts with strikes from your armor. The pulse counts as a Simple Melee weapon and deals 1d8 Thunder damage on a hit. A creature hit by the pulse has Disadvantage on attack rolls against targets other than you until the start of your next turn.",
				" **\u2022 Defensive Field**. While Bloodied, you can take a Bonus Action to gain Temporary Hit Points equal to your Artificer level. You lose these Temporary Hit Points if you doff the armor.",
			],
			action: [["bonus action", "Guardian Armor (Defensive Field)"]],
			weaponOptions: [{
				regExpSearch: /^(?=.*thunder)(?=.*pulse).*$/i,
				name: "Thunder Pulse",
				source: [["EFA", 15]],
				ability: 4,
				type: "Simple",
				damage: [1, 8, "thunder"],
				range: "Melee",
				description: "Target Disadv on attacks vs others than me until my next turn starts",
				abilitytodamage: true,
				efaArcaneArmorDamageUpgrade: "1d10",
				selectNow: true,
			}],
			additional: levels.map(function (n) {
				return n < 3 ? "" : n < 15 ? n + " Temp HP" :
					// Pull is from Perfected Armor
					n + " Temp HP; Pull, Int mod per " + (typePF ? "LR" : "Long Rest");
			}),
		},
		"subclassfeature3.4": { // includes Perfected Armor
			name: "Infiltrator Armor Model",
			source: [["EFA", 15]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = n < 15 ? [
					"***Powered Steps***. +5 ft Speed. ***Dampening Field***. Advantage on Dexterity (Stealth) checks.",
					"***Lightning Launcher***. Once on each of my turns when I hit a creature with it, +1d6 damage.",
				] : [
					"***Lightning Launcher***. 1/turn +1d6 dmg. " + (typePF ? "Target has" : "Hit:") + " 5-ft radius Dim Light \x26 Disadv to attack me until my next turn starts. ***Powered Steps***. +5 ft Speed. ***Dampening Field***. Adv on Stealth.",
					"***Flight***. As a Bonus Action, I can gain a Fly Speed of twice my Speed " + (typePF ? "until" : "till") + " the end of the turn.",
				];
				return desc(txt);
			}),
			descriptionFull: [
				"***Infiltrator***. You customize your armor for subtler undertakings. It has the following features:",
				" **\u2022 Lightning Launcher**. A gemlike node appears on your armor, from which you can shoot bolts of lightning. The launcher counts as a Simple Ranged weapon with a normal range of 90 feet and a long range of 300 feet, and it deals 1d6 Lightning damage on a hit. Once on each of your turns when you hit a creature with the launcher, you can deal an extra 1d6 Lightning damage to that target.",
				" **\u2022 Powered Steps**. Your Speed increases by 5 feet.",
				" **\u2022 Dampening Field**. You have Advantage on Dexterity (Stealth) checks. If the armor imposes Disadvantage on such checks, the Advantage and Disadvantage cancel each other, as normal.",
			],
			weaponOptions: [{
				regExpSearch: /^(?=.*lightning)(?=.*launcher).*$/i,
				name: "Lightning Launcher",
				source: [["EFA", 15]],
				ability: 4,
				type: "Simple",
				damage: [1, 6, "lightning"],
				range: "90/300 ft",
				description: "+1d6 damage once on each of my turns",
				abilitytodamage: true,
				efaArcaneArmorDamageUpgrade: "2d6",
				selectNow: true,
			}],
			// Flight is from Perfected Armor
			additional: levels.map(function (n) {
				return n < 15 ? "" : "Flight, " + (typePF ? "Int" : "Intelligence") + " mod per Long Rest";
			}),
			// Optionally apply the speed and advantage with the automation
			extraname: "Infiltrator Armor - Automation",
			extrachoices: ["Apply Powered Steps (+5 ft speed) and Dampening Field (Stealth Advantage)"],
			"apply powered steps (+5 ft speed) and dampening field (stealth advantage)": {
				name: "Powered Steps and Dampening Field",
				source: [["EFA", 15]],
				speed: { walk: { spd: "+5", enc: "+5" } },
				advantages: [["Stealth", true]],
			},
		},
		"subclassfeature9": {
			name: "Improved Armorer",
			source: [["EFA", 15]],
			minlevel: 9,
			descriptionFull: [
				"You gain the following benefits.",
				"***Armor Replication***. You learn an additional plan for your Replicate Magic Item feature, and it must be in the Armor category. If you replace that plan, you must replace it with another Armor plan.",
				"In addition, you can create an additional item with that feature, and the item must also be in the Armor category.",
				"***Improved Arsenal***. You gain a +1 bonus to attack and damage rolls made with the special weapon of your Arcane Armor model.",
			],
			"improved armorer rules": {
				name: "Improved Armorer",
				source: [["EFA", 15]],
				extraname: "Armorer 9",
				description: desc("I learn an extra Replicate Magic Item plan and can have an extra active item, both of which must be an Armor. I have +1 to attack and damage rolls with my Arcane Armor's weapon."),
				additional: "+1 Armor plan, +1 max active items",
			},
			calcChanges: {
				atkCalc: [
					function (fields, v, output) {
						if (v.theWea && v.theWea.efaArcaneArmorDamageUpgrade) output.magic += 1;
					},
					"I have a +1 bonus to attack and damage rolls made with the special weapon of my Arcane Armor.",
				],
			},
			bonusClassExtrachoices: [{
				"class": "artificer",
				feature: "replicate magic item",
				bonus: 1,
			}],
			autoSelectExtrachoices: [{ extrachoice: "improved armorer rules" }],
		},
		"subclassfeature15": {
			name: "Perfected Armor",
			source: [["EFA", 16]],
			minlevel: 15,
			description: levels.map(function (n){
				return n < 20 ? " [improves Armor Model]" : undefined;
			}),
			descriptionFull: [
				"Your Arcane Armor gains additional benefits based on its model, as detailed below.",
				"***Dreadnaught***. The damage die of your Force Demolisher increases to 2d6 Force damage.",
				"In addition, when you use your Giant Stature, your reach increases by 10 feet, your size can increase to Large or Huge (your choice), and you have Advantage on Strength checks and Strength saving throws for the duration.",
				"***Guardian***. The damage die of your Thunder Pulse increases to 1d10 Thunder damage.",
				"In addition, when a Huge or smaller creature you can see ends its turn within 30 feet of you, you can take a Reaction to magically force that creature to make a Strength saving throw against your spell save DC. On a failed save, you pull the creature up to 25 feet directly toward you to an unoccupied space. If you pull the target to a space within 5 feet of yourself, you can make a melee weapon attack against it as part of this Reaction.",
				"You can take this Reaction a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
				"***Infiltrator***. The damage die of your Lightning Launcher increases to 2d6 Lightning damage. Any creature that takes Lightning damage from your Lightning Launcher glimmers with magical light until the start of your next turn. The glimmering creature sheds Dim Light in a 5-foot radius, and it has Disadvantage on attack rolls against you, as the light jolts it if it attacks you.",
				"Additionally, as a Bonus Action, you can gain a Fly Speed equal to twice your Speed until the end of the current turn. You can take this Bonus Action a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			action: [
				["reaction", "Guardian Armor (Pull)"],
				["bonus action", "Infiltrator Armor (Flight)"],
			],
			extraLimitedFeatures: [{
				name: "Guardian Armor (Pull)",
				usages: "Intelligence modifier per ",
				usagescalc: "event.value = Math.max(1, What('Int Mod'));",
				recovery: "Long Rest",
			}, {
				name: "Infiltrator Armor (Flight)",
				usages: "Intelligence modifier per ",
				usagescalc: "event.value = Math.max(1, What('Int Mod'));",
				recovery: "Long Rest",
			}],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.theWea && v.theWea.efaArcaneArmorDamageUpgrade) {
							if (fields.Damage_Die.indexOf("1d" + v.theWea.damage[1]) !== -1) {
								fields.Damage_Die = fields.Damage_Die.replace("1d" + v.theWea.damage[1], v.theWea.efaArcaneArmorDamageUpgrade);
							}
							if (v.theWea.name == "Lightning Launcher") {
								fields.Description = fields.Description.replace("+1d6 damage once on each of my turns", "1/turn +1d6 damage") +
									"; Target 5-ft rad Dim Light \x26 Disadv to attack me until my next SoT";
							}
						}
					},
					"My Arcane Armor special weapons deal more damage: Thunder Pulse deals 1d10, and the Force Demolisher and Lightning Launcher deal 2d6." +
						"\n \u2022 The Lightning Launcher makes the target glimmer with magic light until the start of my next turn. The glimmering creature sheds Dim Light in a 5-ft radius, and it has Disadvantage on attack rolls against me.",
					5,
				],
			},
		},
	},
}, true);
AddSubClass("artificer", "artillerist", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*artillerist).*$/i,
	subname: "Artillerist",
	source: [["EFA", 16]],
	fullname: "Artillerist",
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 16]],
			minlevel: 3,
			description: " [crafting wands takes me half the time]" + desc("Martial Ranged weapons \x26 Woodcarver's Tools proficiency (other Artisan's Tools if I'm prof)."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Ranged Weaponry***. You gain proficiency with Martial Ranged weapons.",
				"***Tool Proficiency***. You gain proficiency with Woodcarver's Tools. If you already have this proficiency, you gain proficiency with one other type of Artisan's Tools of your choice.",
				"***Wand Crafting***. When you craft a magic Wand, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["shield", "thunderwave", "scorching ray", "shatter", "fireball", "wind wall", "ice storm", "wall of fire", "cone of cold", "wall of force"],
			weaponProfs: [false, false, ["Martial Ranged Weapons"]],
			toolProfs: ["Woodcarver's Tools"],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (!fields.Proficiency && v.isRangedWeapon && v.theWea && /martial/i.test(v.theWea.type)) {
							fields.Proficiency = true;
						};
					},
					"",
					1,
				],
			},
		},
		/*
		"subclassfeature3.1": {
			name: "Artillerist Spells",
			source: [["EFA", 16]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Artillerist Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Shield*, *Thunderwave*"],
					["5", "*Scorching Ray*, *Shatter*"],
					["9", "*Fireball*, *Wind Wall*"],
					["13", "*Ice Storm*, *Wall of Fire*"],
					["17", "*Cone of Cold*, *Wall of Force*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Eldritch Cannon",
			source: [["EFA", 16]],
			minlevel: 3,
			description: desc([
				"As a Magic action, I can use Smith's or Woodcarver's Tools to create an Eldritch Cannon within 5 ft. It lasts for 1 hour, until it has 0 HP, or until I dismiss it as a Magic action.",
				"As a Bonus Action while within 60 ft, I can have it move 15 ft and use Flamethrower, Force Ballista, or Protector. I can expend a spell slot (SS 1+) to restore use of this feature.",
				"I decide its size (Small/Tiny), appearance, and if I'm carrying it or not. See companion page.",
			]),
			descriptionFull: [
				"Using Smith's Tools or Woodcarver's Tools, you can take a Magic action to create a Small or Tiny Eldritch Cannon in an unoccupied space on a horizontal surface within 5 feet of yourself. You determine its appearance, including whether you carry it or not (and your choice of legs or wheels, for the latter). It disappears if it is reduced to 0 Hit Points or after 1 hour. You can dismiss it early as a Magic action.",
				"Once you create a cannon, you can't do so again until you finish a Long Rest or expend a spell slot to create one. You can have only one cannon at a time and can't create one while you already have one.",
			],
			usages: 1,
			recovery: "Long Rest",
			altResource: "SS 1+",
			additional: levels.map(function (n) {
				return n < 3 ? "" : n < 15 ? "1 cannon" : "2 cannons";
			}),
			action: [["action", " (create/dismiss)"], ["bonus action", " (activate)"]],
			creaturesAdd: [["Eldritch Cannon"]],
			creatureOptions: [{
				name: "Eldritch Cannon",
				source: [["EFA", 16]],
				size: [4, 5],
				type: "Object",
				alignment: "",
				ac: 18,
				hp: 15,
				hd: [],
				speed: "15 ft",
				scores: [10, 10, 10, 10, 10, 10],
				immunities: "Poison, Psychic",
				passivePerception: 10,
				challengeRating: "0",
				proficiencyBonus: 2,
				proficiencyBonusLinked: true,
				attacksAction: 0,
				attacks: [{
					name: "Flamethrower",
					ability: 4,
					damage: [2, 8, "fire"],
					range: "15-ft Cone",
					description: "Dex save for half damage; Unattended flammable objects start burning",
					dc: true,
					useSpellMod: "artificer",
					abilitytodamage: false,
					tooltip: "The cannon blasts fire in a 15-ft Cone. Each creature in that area makes a Dexterity saving throw against its creator's spell save DC, taking 2d8 Fire damage on a failed save or half as much damage on a successful one. Flammable objects in the Cone that aren't being worn or carried start burning.",
				}, {
					name: "Force Ballista",
					ability: 4,
					damage: [2, 8, "force"],
					range: "120 ft",
					description: "Creature hit is pushed 5 ft away",
					useSpellMod: "artificer",
					abilitytodamage: false,
					tooltip: "Its creator makes a ranged spell attack originating from the cannon at one creature or object within 120 ft of it. On a hit, the target takes 2d8 Force damage, and if the target is a creature, it is pushed up to 5 ft away from the cannon.",
				}, {
					name: "Detonate",
					ability: 4,
					damage: [3, 10, "force"],
					range: "20-ft Emanation",
					description: "Dex save for half damage; Destroys the cannon",
					dc: true,
					useSpellMod: "artificer",
					abilitytodamage: false,
					tooltip: "When the cannon takes damage, its creator can take a Reaction to command the cannon to detonate if they are within 60 ft of it. Doing so destroys the cannon and forces each creature within 20 ft of it to make a Dexterity saving throw against its creator's spell save DC, taking 3d10 Force damage on a failed save or half as much damage on a successful one.",
				}],
				features: [{
					name: "Healing",
					description: "The cannon regains 2d6 HP whenever *Mending* is cast on it.",
				}, {
					name: "Creator",
					description: "As an object, the cannon only acts when activated by its creator and uses its creator's spell attack and save DC. It has five times its creator's Artificer level in HP. It disappears after 1 hour, when reduced to 0 HP, or when its creator dismisses it as a Magic action.",
				}],
				traits: [{
					name: "Activate Cannon",
					description: "As a Bonus Action while within 60 ft of the cannon, its creator can order it to use Flamethrower, Force Ballista, or Protector, and can direct it to move up to 15 ft before or after that.",
				}, {
					name: "Protector",
					description: "The cannon emits a burst of positive energy that grants itself and each creature of its creator's choice within 10 ft of it a number of Temporary Hit Points equal to 1d8 + its creator's Intelligence modifier (min +1).",
				}, {
					name: "Explosive Cannon (Artillerist 9)",
					minlevel: 9,
					description: "As a Reaction when the cannon takes damage, its creator can detonate it if within 60 ft, see the attack section.",
					eval: function (prefix, lvl) {
						var damageAttacks = /Flamethrower|Force Ballista/i;
						var addedDetonate = false;
						for (var i = 1; i <= 3; i++) {
							var fld = prefix + "Comp.Use.Attack." + i + ".Weapon Selection";
							var value = What(fld);
							if (damageAttacks.test(value)) {
								// upgrade the damage of the attacks
								Value(prefix + "BlueText.Comp.Use.Attack." + i + ".Damage Die", "3d8");
							} else if (!value && !addedDetonate) {
								// add the Detonate attack entry
								Value(fld, "Detonate");
								addedDetonate = true;
							}
						}
						// upgrade Temp HP of Protector
						var traits = prefix + "Comp.Use.Traits";
						Value(traits, What(traits).replace("1d8 + ", "2d8 + "));
					},
					removeeval: function (prefix, lvl) {
						var damageAttacks = /Flamethrower|Force Ballista/i;
						var detonateRx = /Detonate/i;
						for (var i = 1; i <= 3; i++) {
							var fld = prefix + "Comp.Use.Attack." + i + ".Weapon Selection";
							var value = What(fld);
							if (damageAttacks.test(value)) {
								// reset the damage of the attacks
								Value(prefix + "BlueText.Comp.Use.Attack." + i + ".Damage Die", "2d8");
							} else if (detonateRx.test(value)) {
								// remove the Detonate attack entry
								Value(fld, "");
							}
						}
						// reset Temp HP of Protector
						var traits = prefix + "Comp.Use.Traits";
						Value(traits, What(traits).replace("2d8 + ", "1d8 + "));
					},
				}, {
					name: "Shimmering Field Projection (Artillerist 15)",
					minlevel: 15,
					description: "The cannon's creator and their allies have Half Cover while within 10 ft of the cannon.",
				}],
				minlevelLinked: ["artificer"],
				header: "Object",
				calcChanges: {
					hp: function (totalHD, HDobj, prefix) {
						if (!classes.known.artificer) return;
						var artLvl = classes.known.artificer.level;
						HDobj.alt.push(5 * artLvl);
						HDobj.altStr.push(" = 5 \xD7 " + artLvl + " from five times its creator's Artificer level");
					},
					setAltHp: true,
				},
				eval: function (prefix, lvl) {
					// remove the Detonate attack if adding this creature before artificer level 9
					if (lvl[0] < 9) Value(prefix + "Comp.Use.Attack.3.Weapon Selection", "");
				},
			}],
		},
		"subclassfeature5": {
			name: "Arcane Firearm",
			source: [["EFA", 17]],
			minlevel: 5,
			description: desc("After a Long Rest, I can use Woodcarver's Tools to turn a Rod, Staff, Wand, or Martial Ranged weapon into my Arcane Firearm. I can use it for my Artificer spells as a Spellcasting Focus and when I do, my Artificer spells cast through it add +1d8 to one damage roll."),
			descriptionFull: [
				"When you finish a Long Rest, you can use Woodcarver's Tools to carve special sigils into a Rod, Staff, Wand, or Martial Ranged weapon and thereby turn it into your Arcane Firearm. The sigils disappear from the object if you later carve them on a different item. The sigils otherwise last indefinitely.",
				"You can use your Arcane Firearm as a Spellcasting Focus for your Artificer spells. When you cast an Artificer spell through the firearm, roll 1d8, and you gain a bonus to one of the spell's damage rolls equal to the number rolled.",
			],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.thisWeapon[3] && (/\bartificer\b/.test(v.thisWeapon[4]) || (SpellsList[v.thisWeapon[3]].level === 0 && SpellsList[v.thisWeapon[3]].classes.indexOf("artificer") !== -1))) {
							fields.Damage_Die = fields.Damage_Die.replace(/D/g, "d");
							var d8Regex = /(B|C|\d+)d8/;
							if (d8Regex.test(fields.Damage_Die)) {
								var pre = fields.Damage_Die.match(d8Regex)[1];
								var replace = pre === "B" ? "C" : pre === "C" ? "Q" : Number(pre) + 1;
								fields.Damage_Die = fields.Damage_Die.replace(d8Regex, replace + "d8");
							} else if (v.thisWeapon[3] === "eldritch blast") {
								fields.Description += (fields.Description ? "; " : "") + "One ray +1d8 dmg";
							} else {
								fields.Damage_Die += "+1d8";
							}
						}
					},
					"If I use my Arcane Firearm as a Spellcasting Focus for an Artificer spell, I can add +1d8 to one of the spell's damage rolls.",
					10,
				],
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer") return;
						return genericSpellDmgEdit(spellKey, spellObj, "\\w+\\.?", "1d8", true, true);
					},
					"If I use my Arcane Firearm as a Spellcasting Focus for an Artificer spell, I can add +1d8 to one of the spell's damage rolls.",
				],
			},
		},
		"subclassfeature9": {
			name: "Explosive Cannon",
			source: [["EFA", 17]],
			minlevel: 9,
			description: desc("As a Reaction when my cannon takes damage within 60 ft of me, I can detonate it. My cannon's damage rolls and Protector's Temp HP increase by 1d8. See Companion page."),
			descriptionFull: [
				"Every Eldritch Cannon you create is now more destructive. You gain the following benefits.",
				"***Detonate***. When your cannon takes damage, you can take a Reaction to command the cannon to detonate if you are within 60 feet of it. Doing so destroys the cannon and forces each creature within 20 feet of it to make a Dexterity saving throw against your spell save DC, taking 3d10 Force damage on a failed save or half as much damage on a successful one.",
				"***Firepower***. The cannon's damage rolls and the number of Temporary Hit Points granted by Protector increase by 1d8.",
			],
			action: [["reaction", "Detonate Eldritch Cannon"]],
		},
		"subclassfeature15": {
			name: "Fortified Position",
			source: [["EFA", 17]],
			minlevel: 15,
			description: desc([
				"I can now create two cannons with the same Magic action. I must expend a spell slot to create each unless free. I can also activate both with the same Bonus Action.",
				"My allies and I have Half Cover while within 10 ft of my Eldritch Cannon.",
			]),
			descriptionFull: [
				"You're a master at forming well-defended emplacements using your Eldritch Cannon. You gain the following benefits.",
				"***Double Firepower***. You can now have two cannons at the same time, and you can create two with the same Magic action. (If you expend a spell slot to create the first cannon, you must expend another spell slot to create the second.) You can activate both of them with the same Bonus Action, ordering them to use the same activation option or different ones. You can't create a third cannon while you have two.",
				"***Shimmering Field Projection***. You and your allies have Half Cover while within 10 feet of your Eldritch Cannon.",
			],
		},
	},
}, true);
AddSubClass("artificer", "battle smith", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*battle)(?=.*smith).*$/i,
	subname: "Battle Smith",
	source: [["EFA", 18]],
	fullname: "Battle Smith",
	attacks: [1, 1, 1, 1, 2],
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 18]],
			minlevel: 3,
			description: " [crafting weapons takes me half the time]" + desc("I gain proficiency with Smith's Tools (or another Artisan's Tools if I'm already proficient)."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Tool Proficiency***. You gain proficiency with Smith's Tools. If you already have this proficiency, you gain proficiency with one other type of Artisan's Tools of your choice.",
				"***Weapon Crafting***. When you craft a nonmagical or magic weapon, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["heroism", "shield", "shining smite", "warding bond", "aura of vitality", "conjure barrage", "aura of purity", "fire shield", "banishing smite", "mass cure wounds"],
			toolProfs: ["Smith's Tools"],
		},
		/*
		"subclassfeature3.1": {
			name: "Battle Smith Spells",
			source: [["EFA", 18]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Battle Smith Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Heroism*, *Shield*"],
					["5", "*Shining Smite*, *Warding Bond*"],
					["9", "*Aura of Vitality*, *Conjure Barrage*"],
					["13", "*Aura of Purity*, *Fire Shield*"],
					["17", "*Banishing Smite*, *Mass Cure Wounds*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Battle Ready",
			source: [["EFA", 18]],
			minlevel: 3,
			description: desc("I gain Martial weapon proficiency. I can use a proficient weapon as an Artificer Spellcasting Focus. I can use Int instead of Str or Dex for attack and damage rolls with magic weapons."),
			descriptionFull: [
				"Your combat training and your experiments with magic have paid off in two ways.",
				"***Arcane Empowerment***. When you attack with a magic weapon, you can use your Intelligence modifier, instead of your Strength or Dexterity modifier, for the attack and damage rolls.",
				"***Weapon Knowledge***. You gain proficiency with Martial weapons. You can use a weapon with which you have proficiency as a Spellcasting Focus for your Artificer spells.",
			],
			weaponProfs: [false, true],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (!v.isSpell && (v.theWea.isMagicWeapon || v.thisWeapon[1]) && (fields.Mod === 1 || fields.Mod === 2) && Number(What("Int")) > Number(What(fields.Mod === 1 ? "Str" : "Dex"))) {
							fields.Mod = 4;
						}
					},
					"I can use my Intelligence modifier instead of Strength or Dexterity for the attack and damage rolls of magic weapons.",
				],
			},
		},
		"subclassfeature3.2": {
			name: "Steel Defender",
			source: [["EFA", 18]],
			minlevel: 3,
			description: desc("I have a Steel Defender that obeys me and acts on my turn. It only takes the Dodge action unless I command it as a Bonus Action. Within 1 hour of its death, I can touch it and expend a spell slot as a Magic action to have it revive after 1 min. After a Long Rest, I can use Smith's Tools to create a new one, but I can only ever have one. See Companion page."),
			descriptionFull: [
				"Your tinkering has borne you a companion, a **Steel Defender**. You determine the defender's appearance and whether it has two legs or four; your choices don't affect the defender's game statistics.",
				"The **defender** is Friendly to you and your allies and obeys you. It vanishes if you die.",
				"***The Defender in Combat***. In combat, the defender acts during your turn. It can move and take its Reaction on its own, but the only action it takes is the Dodge action unless you take a Bonus Action to command it to take an action. If you have the Incapacitated condition, the defender acts on its own and isn't limited to the Dodge action.",
				"***Restoring or Replacing the Defender***. If the defender has died within the last hour, you can take a Magic action to touch it and expend a spell slot. The defender returns to life after 1 minute with all its Hit Points restored.",
				"Whenever you finish a Long Rest, you can create a new **defender** if you have Smith's Tools in hand. If you already have a defender from this feature, the first one vanishes.",
			],
			action: [["bonus action", " (command)"], ["action", " (revive)"]],
			extraLimitedFeatures: [{
				name: "Steel Defender (Repair)",
				usages: 3,
				recovery: "Day",
			}],
			creaturesAdd: [["Steel Defender"]],
			creatureOptions: [{
				name: "Steel Defender",
				source: [["EFA", 19]],
				size: 3,
				type: "Construct",
				alignment: "Neutral",
				ac: "12+oInt",
				hp: 20,
				hd: [1, 8],
				hdLinked: ["artificer"],
				minlevelLinked: ["artificer"],
				speed: "40 ft",
				scores: [14, 12, 14, 4, 10, 6],
				immunities: "Poison; Charmed, Exhaustion, Poisoned",
				senses: "Darkvision 60 ft",
				passivePerception: 10,
				languages: "Understands the languages of its creator",
				challengeRating: "0",
				proficiencyBonus: 2,
				proficiencyBonusLinked: true,
				attacksAction: 1,
				attacks: [{
					name: "Force-Empowered Rend",
					ability: 4, // will be overridden by useSpellMod
					damage: [1, 8, "force"],
					range: "Melee (5 ft)",
					description: "",
					modifiers: ["", "2+oInt"],
					abilitytodamage: false,
					useSpellMod: "artificer",
				}, {
					name: "Deflect Attack (Reaction)",
					ability: 0,
					damage: [1, 4, "force"],
					range: "Melee (5 ft)",
					description: "After using the Reaction, the attacker takes this damage, no attack roll required",
					modifiers: ["-Prof", "oInt"],
					abilitytodamage: false,
				}],
				features: [{
					name: "Creator",
					description: "The defender obeys its creator and is Friendly to them and their allies. It acts during its creator's turn. It can move and take its Reaction on its own, but only takes the Dodge action unless its creator takes a Bonus Action to command it to take another action. If its creator is Incapacitated, it can take any action, not just Dodge. It vanishes if its creator dies.",
				}, {
					name: "Restoration",
					description: "Within an hour of its death, its creator can touch the defender and take a Magic action to expend a spell slot to have it revive after 1 minute with all its HP.",
				}],
				traits: [{
					name: "Steel Bond",
					description: "The defender adds its " + (typePF ? "creator's " : "") + "Proficiency Bonus to all its ability checks and " + (typePF ? "saving throws" : "saves") + ".",
					addMod: [{
						type: "skill", field: "all", mod: "Prof",
						text: "The defender adds its creator's Proficiency Bonus to all its ability checks and saving throws.",
					}, {
						type: "skill", field: "Init", mod: "Prof",
						text: "The defender adds its creator's Proficiency Bonus to all its ability checks and saving throws.",
					}, {
						type: "save", field: "all", mod: "Prof",
						text: "The defender adds its creator's Proficiency Bonus to all its ability checks and saving throws.",
					}],
				}],
				actions: [{
					name: "Repair (3/Day)",
					description: "The defender, or one Construct or object it can see within 5 ft of itself, regains 2d8 + its creator's Intelligence modifier HP.",
				}, {
					name: "Deflect Attack",
					description: "As a Reaction when a creature the defender can see within 5 ft makes an attack against a creature other than the defender, the defender can impose Disadvantage on the attack roll.",
				}, {
					name: "Arcane Jolt (Battle Smith 9)",
					minlevel: 9,
					description: "Once per turn when the defender hits a target, its creator can use Arcane Jolt to deal +2d6 Force damage to the target or to have a creature or object within 30 ft of the target regain 2d6 HP.",
					eval: function (prefix, lvl) {
						Value(prefix + "Comp.Use.Attack.1.Description", "Arcane Jolt (2d6): Once per turn on hit, deal Force damage or heal target in 30 ft");
					},
					removeeval: function (prefix, lvl) {
						Value(prefix + "Comp.Use.Attack.1.Description", "");
					},
				}, {
					name: "Improved Defender (Battle Smith 15)",
					minlevel: 15,
					description: "Improves Deflect Attack and Arcane Jolt.",
					eval: function (prefix, lvl) {
						var traits = prefix + "Comp.Use.Traits";
						var attack = prefix + "Comp.Use.Attack.";
						// Apply Improved Jolt to attacks and traits
						ReplaceString(attack + "1.Description", "Arcane Jolt (4d6)", false, "Arcane Jolt (2d6)");
						ReplaceString(traits, "4d6", false, /2d6/g, true);
						// Add Deflect Attack (Reaction) attack
						Value(attack + "2.Weapon Selection", "Deflect Attack (Reaction)");
						// Apply Improved Deflection
						ReplaceString(traits, "$1 and the attacker takes 1d4 + its creator's Intelligence mod Force damage.", false, /(impose Disadvantage on the attack roll)\./i, true);
					},
					removeeval: function (prefix, lvl) {
						var traits = prefix + "Comp.Use.Traits";
						var attack = prefix + "Comp.Use.Attack.";
						// Remove Improved Jolt from attacks and traits
						ReplaceString(attack + "1.Description", "Arcane Jolt (2d6)", false, "Arcane Jolt (4d6)");
						ReplaceString(traits, "2d6", false, /4d6/g, true);
						// Remove Deflect Attack (Reaction) attack
						Value(attack + "2.Weapon Selection", "");
						// Apply Improved Deflection
						ReplaceString(traits, "$1.", false, /(impose Disadvantage on the attack roll).*?\./i, true);
					},
				}],
				header: "Construct",
				calcChanges: {
					hp: function (totalHD, HDobj, prefix) {
						if (!classes.known.artificer) return;
						var artLvl = classes.known.artificer.level;
						HDobj.alt.push(5 + 5 * artLvl);
						HDobj.altStr.push(" = 5 as a base\n + 5 \xD7 " + artLvl + " from five times its creator's Artificer level (" + (5 * artLvl) + ")");
					},
					setAltHp: true,
				},
				eval: function (prefix, lvl) {
					// remove the Deflect Attack (Reaction) attack if adding this creature before artificer level 15
					if (lvl[0] < 15) Value(prefix + "Comp.Use.Attack.2.Weapon Selection", "");
				},
			}],
		},
		"subclassfeature5": {
			name: "Extra Attack",
			source: [["EFA", 19]],
			minlevel: 5,
			description: desc("I can attack twice when I take the Attack action on my turn. I can forgo one of these attacks to command my Steel Defender to use Force-Empowered Rend."),
			descriptionFull: "You can attack twice instead of once whenever you take the Attack action on your turn. You can forgo one of your attacks when you take the Attack action to command your **Steel Defender** to take the Force-Empowered Rend action.",
		},
		"subclassfeature9": {
			name: "Arcane Jolt",
			source: [["EFA", 19]],
			minlevel: 9,
			description: levels.map(function (n) {
				var d6s = n < 15 ? 2 : 4;
				return desc("Once per turn when I hit with a magic weapon or my Steel Defender hits, I can deal +" + d6s + "d6 Force damage to the target or heal a creature within 30 ft of the target " + d6s + "d6 HP.")
			}),
			descriptionFull: [
				"When either you hit a target with an attack roll using a magic weapon or your **Steel Defender** hits a target, you can channel magical energy through the strike to create one of the following effects:",
				" **\u2022 Destructive Energy**. The target takes an extra 2d6 Force damage.",
				" **\u2022 Restorative Energy**. Choose one creature or object you can see within 30 feet of the target. Healing energy flows into the chosen recipient, restoring 2d6 Hit Points to it.",
				"You can use this energy a number of times equal to your Intelligence modifier (minimum of once), but you can do so no more than once per turn. You regain all expended uses when you finish a Long Rest.",
			],
			additional: levels.map(function (n) {
				return n < 9 ? "" : (n < 15 ? 2 : 4) + "d6";
			}),
			usages: "Int mod per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
		},
		"subclassfeature15": {
			name: "Improved Defender",
			source: [["EFA", 19]],
			minlevel: 15,
			description: desc("When my Steel Defender uses Deflect Attack, the attacker takes 1d4 + my Int mod Force damage. My Arcane Jolt deals or heals 4d6, which is included above."),
			descriptionFull: [
				"Your Arcane Jolt and **Steel Defender** have become more powerful, granting these benefits.",
				"***Improved Jolt***. The extra damage and healing of your Arcane Jolt both increase to 4d6.",
				"***Improved Deflection***. Whenever your **Steel Defender** uses its Deflect Attack, the attacker takes Force damage equal to 1d4 plus your Intelligence modifier.",
			],
		},
	},
}, true);
AddSubClass("artificer", "cartographer", {
	regExpSearch: /^(?!.*(cleric|druid|sorcerer|warlock|wizard))(?=.*cartographer).*$/i,
	subname: "Cartographer",
	source: [["EFA", 20]],
	fullname: "Cartographer",
	features: {
		"subclassfeature3": {
			name: "Tools of the Trade",
			source: [["EFA", 20]],
			minlevel: 3,
			description: " [crafting spell scrolls takes me half the time]" + desc("Calligrapher's Supplies \x26 Cartographer's Tools proficiency (other Artisan's Tools if " + (typePF ? "already" : "I'm") + " prof)."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Tool Proficiency***. You gain proficiency with Calligrapher's Supplies and Cartographer's Tools. If you already have one of these proficiencies, you gain proficiency with one other type of Artisan's Tools of your choice (or with two other types if you have both).",
				"***Scroll Crafting***. When you scribe a *Spell Scroll* using the crafting rules in the *Player's Handbook*, the amount of time required to craft it is halved.",
			],
			spellcastingExtra: ["faerie fire", "guiding bolt", "healing word", "locate object", "mind spike", "call lightning", "clairvoyance", "banishment", "locate creature", "scrying", "teleportation circle"],
			toolProfs: ["Calligrapher's Supplies", "Cartographer's Tools"],
		},
		/*
		"subclassfeature3.1": {
			name: "Cartographer Spells",
			source: [["EFA", 20]],
			minlevel: 3,
			description: " [always prepared; on the spell sheet]",
			descriptionFull: [
				"When you reach an Artificer level specified in the Cartographer Spells table, you thereafter always have the listed spells prepared.",
				[
					["Artificer Level", "Spells"],
					["3", "*Faerie Fire*, *Guiding Bolt*, *Healing Word*"],
					["5", "*Locate Object*, *Mind Spike*"],
					["9", "*Call Lightning*, *Clairvoyance*"],
					["13", "*Banishment*, *Locate Creature*"],
					["17", "*Scrying*, *Teleportation Circle*"],
				],
			],
		},
		*/
		"subclassfeature3.1": {
			name: "Adventurer's Atlas",
			source: [["EFA", 20]],
			minlevel: 3,
			description: desc("After a Long Rest, I can use Cartographer's Tools to give maps to 1 + my Int mod creatures (me included, min 2) until I die or use this again. Holders add +1d4 " + (typePF ? "to " : "") + "Initiative" + (typePF ? " rolls" : "") + ", know where other holders on the same plane are, and can target each other regardless of sight or cover."),
			descriptionFull: [
				"Whenever you finish a Long Rest while holding Cartographer's Tools, you can use that tool to create a set of magical maps by touching at least two creatures (one of whom can be yourself), up to a maximum number of creatures equal to 1 plus your Intelligence modifier (minimum of two creatures). Each target receives a magical map, which constantly updates to show the relative position of all the map holders but is illegible to all others. The maps last until you die or until you use this feature again, at which point any existing maps created by this feature immediately vanish.",
				"While carrying the map, a target gains the following benefits.",
				"***Awareness***. The target adds 1d4 to its Initiative rolls.",
				"***Positioning***. The target knows the location of all other map holders that are on the same plane of existence as itself. When casting a spell or creating another effect that requires being able to see the effect's target, a map holder can target another map holder regardless of sight or cover, so long as the other map holder is still within the effect's range.",
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "1 + Intelligence modifier maps";
			}),
		},
		"subclassfeature3.2": {
			name: "Mapping Magic",
			source: [["EFA", 21]],
			minlevel: 3,
			description: desc("***Portal Jump***. I can use half my Speed to teleport 10 ft to a space I " + (typePF ? "can " : "") + "see, or " + (typePF ? "within 5 ft of" : "next to") + " a map holder in 30 ft. ***Illuminated Cartography (Int mod/LR)***. Cast *Faerie Fire* with no spell slot."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Illuminated Cartography***. You can cast *Faerie Fire* without expending a spell slot, outlining the affected creatures as if in ink. You can do so a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
				"***Portal Jump***. On your turn, you can spend an amount of movement equal to half your Speed (round down) to teleport to an unoccupied space you can see within 10 feet of yourself or within 5 feet of a creature that is within 30 feet of you and holding one of your Adventurer's Atlas maps. You can't use this benefit if your Speed is 0.",
			],
			usages: typePF ? "Int mod per " : "Intelligence mod per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			additional: "Faerie Fire",
			spellChanges: {
				"faerie fire": {
					firstCol: "oncelr+markedbox",
					changes: "With Mapping Magic, I can cast this spell my Intelligence modifier (min 1) times per Long Rest without expending a spell slot.",
				},
			},
		},
		"subclassfeature5": {
			name: "Guided Precision",
			source: [["EFA", 21]],
			minlevel: 5,
			description: desc("Once per turn when I cast a Cartographer spell or hit a creature affected by my *Faerie Fire*, I can add my Int mod to one damage roll. Damage can't end my *Faerie Fire* Concentration."),
			descriptionFull: [
				"Once per turn, whenever you cast a spell from your Cartographer Spells list or hit a creature affected by your *Faerie Fire* with an attack roll, you can add your Intelligence modifier to one damage roll of the spell or attack.",
				"In addition, taking damage can't cause you to lose Concentration on *Faerie Fire*.",
			],
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (spellObj.psionic || spName !== "artificer") return;
						var aCartoSpells = ["guiding bolt", "mind spike", "call lightning"];
						var toAdd = Math.max(Number(What("Int Mod")), 0);
						if (toAdd && aCartoSpells.indexOf(spellKey) !== -1) {
							return genericSpellDmgEdit(spellKey, spellObj, "\\w+\\.?", toAdd, true, true);
						}
					},
					"Once per turn, I can add my Intelligence modifier to one damage roll of a spell from my Cartographer Spells list or of an attack roll that hits a creature affected by my Faerie Fire.",
				],
			},
		},
		"subclassfeature9": {
			name: "Ingenious Movement",
			source: [["EFA", 21]],
			minlevel: 9,
			description: desc("When I use Flash of Genius, I or a willing creature I can see within 30 ft can teleport up to 30 ft to an unoccupied space that I can see as part of that same Reaction."),
			descriptionFull: "When you use your Flash of Genius, you or a willing creature of your choice that you can see within 30 feet of yourself can teleport up to 30 feet to an unoccupied space you can see as part of that same Reaction.",
		},
		"subclassfeature15": {
			name: "Superior Atlas",
			source: [["EFA", 21]],
			minlevel: 15,
			description: levels.map(function (n) {
				return desc([
					"***Safe Haven***. When a map holder drops to 0 HP but isn't killed, they can sacrifice their map to have " + (n * 2) + " HP (twice my Artificer level) and teleport within 5 ft of me or another holder.",
					"***Unerring Path (1/LR)***. While I hold a map, I can cast *Find the Path* without a spell slot.",
				]);
			}),
			additional: levels.map(function (n) {
				return (n * 2) + " HP";
			}),
			descriptionFull: [
				"Your Adventurer's Atlas improves, gaining the following benefits.",
				"***Safe Haven***. When a map holder would be reduced to 0 Hit Points but not killed outright, that creature can destroy its map. The creature's Hit Points instead change to a number equal to twice your Artificer level, and the creature is teleported to an unoccupied space within 5 feet of you or another map holder of its choice.",
				"***Unerring Path***. If you are one of the map holders for your Adventurer's Atlas, you can cast *Find the Path* without expending a spell slot, without preparing the spell, and without needing spell components. Once you use this benefit, you can't use it again until you finish a Long Rest.",
			],
			spellcastingBonus: [{
				name: "Superior Atlas",
				spells: ["find the path"],
				selection: ["find the path"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"find the path": {
					components: "",
					compMaterial: "",
					changes: "With Superior Atlas, I can cast this spell once per Long Rest without a spell slot, preparing it, or spell components, if I am one of the map holders of my Adventurer's Atlas.",
				},
			},
		},
	},
}, true);

// Backgrounds and their corresponding Background Features
BackgroundList["aberrant heir"] = {
	regExpSearch: /^(?=.*aberrant)(?=.*heir).*$/i,
	name: "Aberrant Heir",
	source: [["EFA", 25]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Charisma",
	skills: ["History", "Intimidation"],
	toolProfs: ["Disguise Kit"],
	gold: 16,
	equipleft: [
		["Costume", "", 4],
		["Disguise kit", "", 3],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", "", 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Aberrant Heir",
};
BackgroundFeatureList["aberrant heir"] = {
	description: "My aberrant dragonmark has made life challenging since it manifested. I might have hidden it or avoided notice, or met suspicion, fear, perhaps along outright antagonism of some dragonmarked houses. I might be associated with the House Tarkanan criminal organization, or I might find my own way in the world, relying on my wits and the power of my mark.",
	source: [["EFA", 25]],
	featsAdd: ["Aberrant Dragonmark"],
	descriptionFull: "Your aberrant dragonmark has made life challenging since it manifested. You might have hidden it successfully for most of your life or managed to avoid notice. Alternatively, you might have encountered suspicion and fear, perhaps coupled with the outright antagonism of one or more dragonmarked houses. You might have formed an association with the House Tarkanan criminal organization (named for one of the most notorious leaders of the aberrant dragonmarked in the War of the Mark twenty-five centuries ago). Or you might struggle to find your own way in the world, relying on your wits and the power of your mark.",
};
BackgroundList["archaeologist"] = {
	regExpSearch: /archaeologist/i,
	name: "Archaeologist",
	source: [["EFA", 26]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Wisdom",
	skills: ["History", "Survival"],
	toolProfs: ["Cartographer's Tools"],
	gold: 17,
	equipleft: [
		["Bullseye lantern", "", 2],
		["Cartographer's tools", "", 6],
		["Map or scroll case, with:", "", 1],
		["- Map", "", ""],
		["Shovel", "", 5],
		["Two-person tent", "", 20],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Archaeologist",
	// from Tomb of Annihilation:
	traitsSourceString: "ToA 192",
	trait: [
		"I love a good puzzle or mystery.",
		"I'm a pack rat who never throws anything away.",
		"Fame is more important to me than money.",
		"I have no qualms about stealing from the dead.",
		"I'm happier in a dusty old tomb than I am in the centers of civilization.",
		"Traps don't make me nervous. Idiots who trigger traps make me nervous.",
		"I might fail, but I will never give up.",
		"You might think I'm a scholar, but I love a good brawl. These fists were made for punching.",
	],
	ideal: [
		"**Preservation**. That artifact belongs in a museum. (Good)",
		"**Greed**. I won't risk my life for nothing. I expect some kind of payment. (Any)",
		"**Death Wish**. Nothing is more exhilarating than a narrow escape from the jaws of death. (Chaotic)",
		"**Dignity**. The dead and their belongings deserve to be treated with respect. (Lawful)",
		"**Immortality**. All my exploring is part of a plan to find the secret of everlasting life. (Any)",
		"**Danger**. With every great discovery comes grave danger. The two walk hand in hand. (Any)",
	],
	bond: [
		"Ever since I was a child, I've heard stories about a lost city. I aim to find it, learn its secrets, and earn my place in the history books.",
		"I want to find my mentor, who disappeared on an expedition some time ago.",
		"I have a friendly rival. Only one of us can be the best, and I aim to prove it's me.",
		"I won't sell an art object or other treasure that has historical significance or is one of a kind.",
		"I'm secretly in love with the wealthy patron who sponsors my archaeological exploits.",
		"I hope to bring prestige to a library, a museum, or a university.",
	],
	flaw: [
		"I have a secret fear of some common wild animal \u2015 and in my work, I see them everywhere.",
		"I can't leave a room without searching it for secret doors.",
		"When I'm not exploring dungeons or ruins, I get jittery and impatient.",
		"I have no time for friends or family. I spend every waking moment thinking about and preparing for my next expedition.",
		"When given the choice of going left or right, I always go left.",
		"I can't sleep except in total darkness.",
	],
	extra: [
		"Select a Signature Item",
		"10-foot pole",
		"Crowbar",
		"Hat",
		"Hooded lantern",
		"Medallion",
		"Shovel",
		"Sledgehammer",
		"Whip",
	],
};
BackgroundFeatureList["archaeologist"] = {
	description: "I've made a lifelong study of the lost and fallen cultures of the past, visiting their ruins, deciphering their writing, and examining their masterworks. I combine the qualities of a learned historian with the grit of a treasure hunter. Some archaeologists plunder treasures in search of wealth or fame, but most consider it their calling to learn from the past.",
	source: [["EFA", 26]],
	featsAdd: ["Skilled"],
	descriptionFull: "You've made a lifelong study of the lost and fallen cultures of the past, visiting their ruins, deciphering their written records, and examining their surviving masterworks. Perhaps you studied at Morgrave University or a similar institution, supplementing your time in the library with fieldwork amid ancient ruins in remote locations. Some archaeologists plunder the treasures of the past in search of wealth or fame, but most consider it their calling to learn from the past. In any case, the archaeologists of Eberron combine the qualities of learned historians with the grit of treasure hunters.",
};
BackgroundList["house agent"] = {
	regExpSearch: /^(?=.*house)(?=.*agent).*$/i,
	name: "House Agent",
	source: [["EFA", 26]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Charisma",
	skills: ["Investigation", "Persuasion"],
	toolProfs: [["An Artisan's Tools", 1]],
	gold: 20,
	equipleft: [
		["Artisan's tools (same as proficiency)", "", ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Agent",
	// from Eberron: Rising from the Last War:
	traitsSourceString: "E:RLW 53",
	trait: [
		"I never let emotion complicate work.",
		"I'm always looking to improve efficiency.",
		"I share trivia about my house's business (medicine, ships, warforged).",
		"I hold myself and anyone I work with to extremely high standards.",
		"I never forget an insult made against myself or my house.",
		"I'm very excited and enthusiastic about everything my house does.",
		"I'm representing my house and take great pride in my personal appearance.",
		"I'm critical of monarchies and opposed to any restrictions on the houses.",
	],
	ideal: [
		"**Common Good**. My house serves a vital function, and its prosperity will help everyone. (Good)",
		"**Tradition**. I uphold traditions of my house and bring honor to my family. (Lawful)",
		"**Innovation**. Abandon old traditions and find better ways to do things. (Chaotic)",
		"**Power**. I want to ensure the prosperity of my house and wield its power myself. (Evil)",
		"**Discovery**. I want to learn all I can, both for my house and for my own curiosity. (Any)",
		"**Comfort**. I want to ensure that me and friends of mine enjoy the best things in life. (Any)",
	],
	bond: [
		"My house is my family, and I would do anything for my family.",
		"I love someone from another house, but the relationship is forbidden.",
		"Someone I love was killed by a rival faction within my house, and I will have revenge.",
		"I don't care about the house as a whole, but I would do anything for my old mentor.",
		"I believe my house needs to evolve to survive, and I need to lead that change.",
		"I'm determined to impress the leaders of my house, and to become a leader myself.",
	],
	flaw: [
		"I'm overly concerned with following established procedures and protocols.",
		"I'm obsessed with conspiracy theories and worried about secret societies and hidden demons.",
		"I believe that my house and bloodline makes me better than everyone else.",
		"I'm concealing a secret that could get me driven from my house.",
		"I have strong religious beliefs that aren't widespread in my house.",
		"I'm working for a hidden faction in my house that gives me secret assignments.",
	],
	extra: [
		"Select a House Agent Role",
		"Acquisition",
		"Investigation",
		"Research \u0026 Development",
		"Security",
		"Intimidation",
		"Exploration",
		"Negotiation",
		"Covert Operations",
	],
};
BackgroundFeatureList["house agent"] = {
	description: "I am connected to a dragonmarked house, by birth or as an employee, but I haven't (yet) manifested a dragonmark. I've earned my living doing the business of the house, serving as the hands, feet, and eyes of house leadership in the world. I might have old friends, mentors, and rivals in the house I serve, plus allies or enemies in other houses.",
	source: [["EFA", 26]],
	featsAdd: ["Lucky"],
	descriptionFull: "You are connected to one of the dragonmarked houses, but you haven't (yet) manifested a dragonmark. You might be a member of the family by birth or an employee of the house with no familial connection. You've earned your living by doing the business of the house, serving as the hands, feet, and eyes of house leadership in the world. You might have many old friends, mentors, and rivals in the house you serve, plus allies or enemies in other houses.",
};
BackgroundList["house cannith heir"] = {
	regExpSearch: /^(?=.*house)(?=.*cannith)(?=.*heir).*$/i,
	name: "House Cannith Heir",
	source: [["EFA", 27]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Intelligence",
	skills: ["Investigation", "Sleight of Hand"],
	toolProfs: [["An Artisan's Tools", 1]],
	gold: 17,
	equipleft: [
		["Artisan's tools (same as proficiency)", "", ""],
		["Crowbar", "", 5],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Pouch", 2, 1],
	],
	feature: "House Cannith Heir",
};
BackgroundFeatureList["house cannith heir"] = {
	description: "As a scion of House Cannith, I'm expected to contribute to the success of the house that creates the wonders of the modern world, through invention, scholarship, business, or diplomacy. The only thing that can stand in my and my house's way is the deep rift within it, between three barons claiming leadership. I have my preference who's the true head.",
	source: [["EFA", 27]],
	featsAdd: ["Mark of Making"],
	descriptionFull: "As a scion of House Cannith, you carry a proud legacy. Cannith creates wonders of the modern world, and you're expected to contribute to the ongoing success of the house through invention, scholarship, business, or diplomacy. The only thing that can stand in your way is the deep rift within your own house. The sooner the three barons sort out which of them is the true head of the house (and you, no doubt, have your preference), the sooner House Cannith can claim its rightful position of leadership among all the dragonmarked houses.",
};
BackgroundList["house deneith heir"] = {
	regExpSearch: /^(?=.*house)(?=.*deneith)(?=.*heir).*$/i,
	name: "House Deneith Heir",
	source: [["EFA", 27]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Wisdom",
	skills: ["Insight", "Perception"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 1,
	equipleft: [
		["Gaming set (same as proficiency)", "", ""],
		["Healer's kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Spear", "", 3],
		["Shortbow", "", 2],
		["Quiver, with:", "", 1],
		["- Arrows", 20, 0.05],
	],
	equip1stPage: {
		weapons: ["Spear", "Shortbow"],
		ammo: [["Arrows", 20]],
	},
	feature: "House Deneith Heir",
};
BackgroundFeatureList["house deneith heir"] = {
	description: "As an heir of House Deneith, I've been trained for combat, not to seek it out, but not to shy from it. I've learned duty, honor, and the laws that govern society. As I established my name in the house, I might have been a bodyguard, mercenary, or marshal hunting fugitives. Now I'm ready to claim my standing in the mightiest dragonmarked house.",
	source: [["EFA", 27]],
	featsAdd: ["Mark of Sentinel"],
	descriptionFull: "As an heir of House Deneith, you've been trained for combat\u2014not to seek it out, but not to shy from it either. You've learned the importance of duty, honor, and the laws used to govern society when duty and honor fail. As you established your name in the house, you might have worked as a bodyguard for some minor dignitary, as a mercenary, or as a marshal hunting fugitives. Now you're prepared to claim your rightful standing in the mightiest of the dragonmarked houses.",
};
BackgroundList["house ghallanda heir"] = {
	regExpSearch: /^(?=.*house)(?=.*ghallanda)(?=.*heir).*$/i,
	name: "House Ghallanda Heir",
	source: [["EFA", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Wisdom, and Charisma",
	skills: ["Insight", "Persuasion"],
	toolProfs: ["Cook's Utensils"],
	gold: 26,
	equipleft: [
		["Cook's utensils", "", 8],
		["Iron pot", "", 10],
		["Lamp", "", 1],
		["Oil, flasks of", 5, 1],
		["Perfume", "", ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Ghallanda Heir",
};
BackgroundFeatureList["house ghallanda heir"] = {
	description: "Thanks to House Ghallanda, I grew up with creature comforts, good drink, delicious food, and lively conversation. I might be a charming scion who loves a pleasant evening by the hearth, or a schemer who exploits trust and friendship to bend others to my will. I might adventure to learn other cuisines, expand my contacts, or earn enough to open my own inn.",
	source: [["EFA", 28]],
	featsAdd: ["Mark of Hospitality"],
	descriptionFull: "Thanks to your connections to House Ghallanda, you grew up accustomed to creature comforts, lively conversation, good drink, and delicious food. You might be a charming and witty scion of the house who loves nothing more than a pleasant evening beside a warm hearth. Or you could be a schemer who exploits bonds of trust and friendship to bend others to your will. You might pursue an adventuring career to master the cuisines of other cultures and ages, expand your network of useful contacts, or earn enough money to open your own inn.",
};
BackgroundList["house jorasco heir"] = {
	regExpSearch: /^(?=.*house)(?=.*jorasco)(?=.*heir).*$/i,
	name: "House Jorasco Heir",
	source: [["EFA", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Wisdom",
	skills: ["Medicine", "Stealth"],
	toolProfs: ["Herbalism Kit"],
	gold: 25,
	equipleft: [
		["Healer's kit", "", 3],
		["Herbalism kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Jorasco Heir",
};
BackgroundFeatureList["house jorasco heir"] = {
	description: "House Jorasco taught me ways to combat illness and injury, both magically and medically, and to ensure I'm always appropriately compensated for it, to guarantee the health and longevity of House Jorasco. I might be a kindly healer with no stomach for combat or a dispassionate specialist who knows exactly how to incapacitate or kill with precise strikes.",
	source: [["EFA", 28]],
	featsAdd: ["Mark of Healing"],
	descriptionFull: "House Jorasco teaches that illness and injury stalk the living like ghosts, robbing people of health and longevity. You've been taught ways to combat these scourges, both magically and medically. You're trained to use those skills in the service of others\u2014and to ascertain that you are always appropriately compensated for this service, ensuring the health and longevity of House Jorasco. You might be a kindly healer with no stomach for combat or a dispassionate specialist who knows exactly how to incapacitate or kill an enemy with precise strikes.",
};
BackgroundList["house kundarak heir"] = {
	regExpSearch: /^(?=.*house)(?=.*kundarak)(?=.*heir).*$/i,
	name: "House Kundarak Heir",
	source: [["EFA", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Intelligence",
	skills: ["Arcana", "Investigation"],
	toolProfs: ["Thieves' Tools"],
	gold: 10,
	equipleft: [
		["Thieves' tools", "", 1],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Kundarak Heir",
};
BackgroundFeatureList["house kundarak heir"] = {
	description: "I take pride in my family's work of safeguarding the valuables of Khorvaire, and in my house's reputation for professionalism, honor, and order as a leader among the clans of the Mror Holds. I might uphold that reputation, place my own sense of honor over my family's, or I could rebel against the house's expectations and flout the demands of honor.",
	source: [["EFA", 29]],
	featsAdd: ["Mark of Warding"],
	descriptionFull: "As an heir of House Kundarak, you take great pride in your family and its work of safeguarding the valuables of Khorvaire. Your house has always been a leader among the clans of the Mror Holds. Though it has never held the crown, it has a reputation for professionalism, honor, and order. You might strive to uphold that reputation, you might place your own sense of honor over your family's, or you could rebel against the house's expectations and flout the demands of honor.",
};
BackgroundList["house lyrandar heir"] = {
	regExpSearch: /^(?=.*house)(?=.*lyrandar)(?=.*heir).*$/i,
	name: "House Lyrandar Heir",
	source: [["EFA", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Charisma",
	skills: ["Acrobatics", "Nature"],
	toolProfs: ["Navigator's Tools"],
	gold: 10,
	equipleft: [
		["Navigator's tools", "", 2],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Lyrandar Heir",
};
BackgroundFeatureList["house lyrandar heir"] = {
	description: "As an heir of House Lyrandar, the wind is my ally, the sea and sky my dominion. My house is on the ascendancy thanks to its airships. I might have spent my early career as a sailor, navigator, shipwright, airship crew member, or a member of the Raincallers' Guild. My house might send me to hunt pirates, search for magical technology, or salvage airships.",
	source: [["EFA", 29]],
	featsAdd: ["Mark of Storm"],
	descriptionFull: "As an heir of House Lyrandar, the wind is your ally, the sea and sky your dominion. Despite the devastation of the Last War, your house is on the ascendancy, buoyed by its mastery of the new airship technology. You might have spent your early career on the sea as a sailor or navigator; as a shipwright; or as a member of the Raincallers' Guild, manipulating the weather and assisting with irrigation and similar public works. Or you might have been among the first in your house to take to the skies as part of an airship crew. Service to the house might call you to hunt pirates in the Lhazaar Sea, to explore ancient ruins in search of magical technology to bind elemental forces, or to salvage a wrecked airship in the Mournland.",
};
BackgroundList["house medani heir"] = {
	regExpSearch: /^(?=.*house)(?=.*medani)(?=.*heir).*$/i,
	name: "House Medani Heir",
	source: [["EFA", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Wisdom",
	skills: ["Insight", "Investigation"],
	toolProfs: ["Disguise Kit"],
	gold: 10,
	equipleft: [
		["Disguise kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Medani Heir",
};
BackgroundFeatureList["house medani heir"] = {
	description: "As a member of House Medani, my life revolves around preventing others from engaging in subterfuge. I see the world as an intricate web of schemes, plots, and counterplots, and use instinct to predict threats to my clients and defend against them well before those threats can turn into danger. Making sure no one ever draws a blade is the Medani way.",
	source: [["EFA", 30]],
	featsAdd: ["Mark of Detection"],
	descriptionFull: "As a member of House Medani, your life revolves around subterfuge\u2014not engaging in it, but preventing others from doing so. You see the world around you as an intricate web of schemes, plots, and counterplots. Assessing the range of possibilities, you use instinct to predict threats to your clients and defend against them well before those threats can turn into danger. Defending against an assassin's blade is a job any Deneith sellsword or Tharashk enforcer can do\u2014making sure no one ever draws that blade is the Medani way.",
};
BackgroundList["house orien heir"] = {
	regExpSearch: /^(?=.*house)(?=.*orien)(?=.*heir).*$/i,
	name: "House Orien Heir",
	source: [["EFA", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Intelligence",
	skills: ["Acrobatics", "Athletics"],
	toolProfs: ["Cartographer's Tools"],
	gold: 18,
	equipleft: [
		["Cartographer's tools", "", 6],
		["Map or scroll case, with:", "", 1],
		["- Map", "", ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Orien Heir",
};
BackgroundFeatureList["house orien heir"] = {
	description: "Before the Last War, House Orien's trade roads and lightning rails were the lifeblood of Khorvaire, but the war cut those arteries. Reestablishing routes across the Mournland is the house's top priority. Meanwhile, I can serve my house by finding missing couriers, recovering stolen goods, and troubleshooting disruptions to the lightning rail.",
	source: [["EFA", 30]],
	featsAdd: ["Mark of Passage"],
	descriptionFull: "Before the Last War, Orien's influence covered Khorvaire, and its trade roads and lightning rails were the lifeblood of a vibrant kingdom. But the war cut those arteries, leaving Galifar dead and House Orien bloodied. While the house's couriers and shippers still keep goods moving on both sides of the continent, finding a way to reestablish routes across the Mournland remains the house's top priority. In the meantime, Orien adventurers can serve their house by investigating missing couriers, recovering goods stolen from caravans, and troubleshooting disruptions to the lightning rail.",
};
BackgroundList["house phiarlan heir"] = {
	regExpSearch: /^(?=.*house)(?=.*phiarlan)(?=.*heir).*$/i,
	name: "House Phiarlan Heir",
	source: [["EFA", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Wisdom, and Charisma",
	skills: ["Deception", "Stealth"],
	toolProfs: ["Disguise Kit"],
	gold: 10,
	equipleft: [
		["Disguise kit", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Phiarlan Heir",
};
BackgroundFeatureList["house phiarlan heir"] = {
	description: "Though I have seen wealth, fame, and beauty as a child of House Phiarlan, I consider knowledge (and the power it brings) the greatest treasure of all. I might pursue that power as an artist or performer, always alert for secrets even as I entertain the world. Or I might foster ties to the Serpentine Table, the secretive espionage arm of my house.",
	source: [["EFA", 31]],
	featsAdd: ["Mark of Shadow"],
	descriptionFull: "Though you have seen wealth, fame, and beauty as a child of House Phiarlan, you consider knowledge (and the power it brings) the greatest treasure of all. You might pursue that power as an artist or performer, always alert for secrets even as you regale the world with story, song, acrobatics, or art. Or you might foster ties to the secretive espionage arm of your house: the Serpentine Table.",
};
BackgroundList["house sivis heir"] = {
	regExpSearch: /^(?=.*house)(?=.*sivis)(?=.*heir).*$/i,
	name: "House Sivis Heir",
	source: [["EFA", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Intelligence, Wisdom, and Charisma",
	skills: ["History", "Perception"],
	toolProfs: ["Calligrapher's Supplies"],
	gold: 8,
	equipleft: [
		["Calligrapher's supplies", "", 5],
		["Ink", "", ""],
		["Ink pen", 5, ""],
		["Paper, sheets of", 30, ""],
		["Parchment, sheets of", 9, ""],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Sivis Heir",
};
BackgroundFeatureList["house sivis heir"] = {
	description: "For nearly thirty centuries, my family has worked to " + (typePF ? "maintain" : "keep") + " order through communication, settling the disputes of sovereigns and helping the dragonmarked houses find their place. While the other houses fight for fame and recognition, House Sivis plays a long game of subtle influence behind the scenes, keeping order amid the chaos of unending intrigue.",
	source: [["EFA", 31]],
	featsAdd: ["Mark of Scribing"],
	descriptionFull: "For nearly thirty centuries, your family has worked to maintain order. Communication is the cord that binds civilization together, and your ancestors settled the disputes of sovereigns and helped the dragonmarked houses find a place in the world. Few people realize the influence House Sivis has had on the shape of the modern age\u2014just as few know how often a royal adviser holds more power than the actual ruler. While the other dragonmarked houses fight for fame and recognition, House Sivis plays a long game of subtle influence behind the scenes, keeping order amid the chaos of unending intrigue.",
};
BackgroundList["house tharashk heir"] = {
	regExpSearch: /^(?=.*house)(?=.*tharashk)(?=.*heir).*$/i,
	name: "House Tharashk Heir",
	source: [["EFA", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Wisdom",
	skills: ["Perception", "Survival"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 2,
	equipleft: [
		["Climber's kit", "", 12],
		["Gaming set (same as proficiency)", "", ""],
		["Hunting trap", "", 25],
		["Manacles", "", 6],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Tharashk Heir",
};
BackgroundFeatureList["house tharashk heir"] = {
	description: "In House Tharashk, I learned self-reliance early on. What my young house lacks in resources, it makes up for in spirit and determination. Tharashk has a destiny to fulfill, and I have a part in it. In combat and social interaction, I have learned to play the role of the hunter: study my enemies, exploit their weaknesses, and do whatever it takes to achieve victory.",
	source: [["EFA", 32]],
	featsAdd: ["Mark of Finding"],
	descriptionFull: "Heirs of other houses lead lives of luxury, but in House Tharashk you learned self-reliance from an early age. What your young house lacks in resources, it makes up for in spirit and determination. Tharashk has a destiny to fulfill, and you have a part in it. Whether in combat or in social interaction, you have learned to play the role of the hunter: study your enemies, exploit their weaknesses, and do whatever it takes to achieve victory.",
};
BackgroundList["house thuranni heir"] = {
	regExpSearch: /^(?=.*house)(?=.*thuranni)(?=.*heir).*$/i,
	name: "House Thuranni Heir",
	source: [["EFA", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Charisma",
	skills: ["Performance", "Stealth"],
	toolProfs: [["A Musical Instrument", 1]],
	gold: 13,
	equipleft: [
		["Costume", "", 4],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Musical instrument (same as proficiency)", "", ""],
	],
	feature: "House Thuranni Heir",
};
BackgroundFeatureList["house thuranni heir"] = {
	description: "Given House Thuranni's short history and focus on espionage, its leaders expect me to further the interests of the house at every opportunity, and my every move has been watched closely. Not every heir must spy for its elders, but even the house's most insular artisans must keep up with current politics and pass on or collect information when asked.",
	source: [["EFA", 32]],
	featsAdd: ["Mark of Shadow"],
	descriptionFull: "Given House Thuranni's short history and focus on espionage, its leaders expect you to further the interests of the house at every opportunity. During the house's formative years as an independent entity, every move you make has been watched closely. This isn't to say that every Thuranni heir must actively spy at the behest of house elders. But even the house's most insular artists and artisans must keep up with current political events and pass on or collect information when asked.",
};
BackgroundList["house vadalis heir"] = {
	regExpSearch: /^(?=.*house)(?=.*vadalis)(?=.*heir).*$/i,
	name: "House Vadalis Heir",
	source: [["EFA", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Wisdom, and Charisma",
	skills: ["Animal Handling", "Nature"],
	toolProfs: ["Herbalism Kit"],
	gold: 29,
	equipleft: [
		["Herbalism kit", "", 3],
		["Net", "", 3],
	],
	equipright: [
		["Fine clothes", "", 6],
	],
	feature: "House Vadalis Heir",
};
BackgroundFeatureList["house vadalis heir"] = {
	description: "I have grown up with respect for both family and nature. I understand the culture of the Five Nations, but don't get drawn into its games of ambition and status. I know the beauty, power, and miracles inherent in life, and my insights into the natural world let me see through the lies of city folk without letting on how much their subterfuge I recognize.",
	source: [["EFA", 33]],
	featsAdd: ["Mark of Handling"],
	descriptionFull: "You have grown up with respect for both family and nature. You understand the culture of the Five Nations, but you don't get drawn into the games of ambition and status that others play. You know the beauty and power inherent in life, the mysteries of birth and death, and the miracles that happen in between. Your insights into the natural world allow you to see through the lies and deception of city folk\u2014and never let on how much of their subterfuge you recognize.",
};
BackgroundList["inquisitive"] = {
	regExpSearch: /inquisitive/i,
	name: "Inquisitive",
	source: [["EFA", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Charisma",
	skills: ["Insight", "Investigation"],
	toolProfs: ["Thieves' Tools"],
	gold: 10,
	equipleft: [
		["Bullseye lantern", "", 2],
		["Crowbar", "", 5],
		["Oil, flasks of", 10, 1],
		["Thieves' tools", "", 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Inquisitive",
};
BackgroundFeatureList["inquisitive"] = {
	description: "Fueled by a boundless curiosity, I have honed my talents of investigation and deduction to explore mysteries, unearth corruption and conspiracies, find missing people, recover stolen goods, and solve crimes. I might have worked freelance, for an inquisitive agency (perhaps licensed by House Medani or Tharashk), for a police force, or reported for a broadsheet.",
	source: [["EFA", 33]],
	featsAdd: ["Alert"],
	descriptionFull: "You have honed your talents of investigation and deduction\u2014fueled by a boundless curiosity\u2014to explore mysteries, find missing people, recover stolen goods, unearth corruption and conspiracies, and solve crimes. As an inquisitive, you might have pursued freelance work, signed on with an inquisitive agency (perhaps one licensed by a dragonmarked house such as Medani or Tharashk), reported for a broadsheet, or worked for a police force.",
};

// Species
RaceList["changeling"] = {
	regExpSearch: /changeling/i,
	name: "Changeling",
	source: [["EFA", 34]],
	plural: "Changelings",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	skillstxt: "Choose 2: Deception, Insight, Intimidation, Performance, or Persuasion",
	action: [["action", "Shape-Shift"]],
	trait: [
		"**Changeling** (Fey creature type)",
		"##\u25C6 Changeling Instincts##. I gain proficiency in two skills, chosen from Deception, Insight, Intimidation, Performance, or Persuasion.",
		"##\u25C6 Shape-Shifter##. As an action, I can change my appearance and voice, including coloration, hair, sex, height, weight, and size (Medium or Small). I can look like another species, but not like someone I've never seen, and must keep my arrangement of limbs. My gear doesn't change. While shape-shifted, I have Advantage on Charisma checks. I " + (typePF ? "can revert back" : "revert") + " as an action.",
	],
	descriptionFull: [
		"***Changeling Instincts***. Thanks to your connection to the fey realm, you gain proficiency in two of the following skills of your choice: Deception, Insight, Intimidation, Performance, or Persuasion.",
		"***Shape-Shifter***. As an action, you can shape-shift to change your appearance and your voice. You determine the specifics of the changes, including your coloration, hair length, and sex. You can also adjust your height and weight and can change your size between Medium and Small. You can make yourself appear as a member of another playable species, though none of your game statistics change. You can't duplicate the appearance of an individual you've never seen, and you must adopt a form that has the same basic arrangement of limbs that you have. This trait doesn't change your clothing and equipment.",
		"While shape-shifted with this trait, you have Advantage on Charisma checks.",
		"You stay in the new form until you take an action to revert to your true form.",
	],
	// from ERftLW
	age: " mature slightly faster than humans but share a similar lifespan, typically a century or less. While a changeling can transform to conceal their age, the effects of aging affect them similarly to humans",
	height: " are about 2-4 ft (small) or 5-6 ft (medium) tall (5'1\" + 2d4\")",
	weight: " weigh around 140 lb (115 + 2d4 \xD7 2d4 lb)",
	heightMetric: " are about 60-120 cm (small) or 150-180 cm (medium) tall (155 + 5d4 cm)",
	weightMetric: " weigh around 65 kg (52 + 5d4 \xD7 4d4 / 10 kg)",
};
RaceList["kalashtar"] = {
	regExpSearch: /kalashtar/i,
	name: "Kalashtar",
	source: [["EFA", 35]],
	plural: "Kalashtar",
	size: 3,
	speed: { walk: { spd: 30, enc: 20 } },
	dmgres: ["Psychic"],
	advantages: [["Wisdom", true], ["Charisma", true]],
	savetxt: {
		text: ["**Adv on** Wis and Cha saves"],
		immune: ["Being targeted by *Dream*"],
	},
	action: [["action", "Mind Link (give/end)"]],
	trait: [
		"**Kalashtar** (Aberration creature type)",
		"##\u25C6 Dual Mind##. I have Advantage on Wisdom and Charisma saving throws.",
		"##\u25C6 Mental Discipline##. I have Resistance to Psychic damage.",
		"##\u25C6 Mind Link##. I have telepathy (10 ft \xD7 my level). As a Magic action, I can let a creature I talk to telepathically reply in kind for 1 hour or until I end it as a Magic action.",
		"##\u25C6 Severed from Dreams##. The *Dream* spell can't target me. After a Long Rest, I gain a skill proficiency of my choice until my next Long Rest.",
	],
	descriptionFull: [
		"***Dual Mind***. You have Advantage on Wisdom and Charisma saving throws.",
		"***Mental Discipline***. You have Resistance to Psychic damage.",
		"***Mind Link***. You have telepathy with a range in feet equal to 10 times your level. When you're using this trait to speak telepathically to a creature, you can take a Magic action to give that creature the ability to speak telepathically with you for 1 hour or until you take another Magic action to end this effect.",
		"***Severed from Dreams***. You can't be the target of the *Dream* spell. In addition, when you finish a Long Rest, you gain proficiency in one skill of your choice. This proficiency lasts until you finish another Long Rest.",
	],
	changeeval: function (lvl, chc) {
		if (lvl[0]) processVision(false, "Kalashtar: Mind Link", [["Telepathy", lvl[0] * 10]]);
		if (lvl[1]) processVision(true,  "Kalashtar: Mind Link", [["Telepathy", lvl[1] * 10]]);
	},
	// from ERftLW
	age: " reach adulthood in their late teens and live less than 100 years",
	height: " are about 6-7 ft tall (5'4\" + 2d6\")",
	weight: " weigh around 145 lb (110 + 2d6 \xD7 1d6 lb)",
	heightMetric: " are about 165-190 cm tall (160 + 5d6 cm)",
	weightMetric: " weigh around 65 kg (50 + 5d6 \xD7 2d6 / 10 kg)",
};
RaceList["half-elf-khoravar"] = {
	regExpSearch: /half.el[fv]|khoravar/i,
	name: "Khoravar",
	source: [["EFA", 36]],
	plural: "Khoravar",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	vision: [["Darkvision", 60]],
	savetxt: { adv_vs: ["Charmed"] },
	skillstxt: "Choose 1 skill or tool proficiency; I can replace it with another after a Long Rest",
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Fey Gift",
		level: [0, 0],
		"class": ["cleric", "druid", "wizard"],
		selection: ["friends"],
	}],
	trait: [
		"**Khoravar**",
		"##\u25C6 Fey Ancestry##. I have Advantage on saves to avoid" + (typePF ? "/end" : " or end being") + " Charmed.",
		"##\u25C6 Fey Gift##. I know *Friends* and can replace it with another Cleric, Druid, or Wizard cantrip after a Long Rest. Int, Wis, or Cha is my spellcasting ability for it (choose one).",
		"##\u25C6 Lethargy Resilience##. When I fail a save to avoid or end being Unconscious, I can succeed instead. Once used, I can't do so again until I finish 1d4 Long Rests.",
		"##\u25C6 Skill Versatility##. I gain one skill or tool proficiency, which I can change after a Long Rest.",
	],
	features: {
		"lethargy resilience": {
			name: "Lethargy Resilience",
			minlevel: 1,
			usages: 1,
			recovery: "1d4 LR",
		},
	},
	descriptionFull: [
		"***Darkvision***. You have Darkvision with a range of 60 feet.",
		"***Fey Ancestry***. You have Advantage on saving throws you make to avoid or end the Charmed condition.",
		"***Fey Gift***. You know the *Friends* cantrip. Whenever you finish a Long Rest, you can replace that cantrip with a different cantrip from the Cleric, Druid, or Wizard spell list. Intelligence, Wisdom, or Charisma is your spellcasting ability for it (choose the ability when you select this species).",
		"***Lethargy Resilience***. When you fail a saving throw to avoid or end the Unconscious condition, you can succeed instead. Once you use this trait, you can't do so again until you finish 1d4 Long Rests.",
		"***Skill Versatility***. You gain proficiency in one skill or with one tool of your choice. Whenever you finish a Long Rest, you can replace it with another skill or tool proficiency.",
	],
	// from PHB half-elf:
	age: " reach adulthood around age 20 and often live over 180 years",
	height: " are about 5-6 ft tall (4'9\" + 2d8\")",
	weight: " weigh around 155 lb (110 + 2d8 \xD7 2d4 lb)",
	heightMetric: " are about 150-185 cm tall (145 + 5d8 cm)",
	weightMetric: " weigh around 70 kg (50 + 5d8 \xD7 4d4 / 10 kg)",
};
RaceList["shifter"] = {
	regExpSearch: /shifter/i,
	name: "Shifter",
	source: [["EFA", 37]],
	plural: "Shifters",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	skillstxt: "Choose 1: Acrobatics, Athletics, Intimidation, or Survival",
	vision: [["Darkvision", 60]],
	trait: [ // Just for the variants to reference
		"##\u25C6 Bestial Instincts##. I gain proficiency in Acrobatics, Athletics, Intimidation, or Survival.",
	],
	variants: [], // filled by the AddSubRace() below, and without a "basic" variant, as an option has to be chosen
	features: {
		"shifting": {
			name: "Shift",
			minlevel: 1,
			usages: "Proficiency Bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "Long Rest",
			action: [["bonus action", " (start/end)"]],
			additional: ProficiencyBonusList.map(function (n) { return 2 * n + " Temp HP"; }),
		},
	},
	descriptionFull: [
		"***Bestial Instincts***. Channeling the beast within, you gain proficiency in one of the following skills of your choice: Acrobatics, Athletics, Intimidation, or Survival.",
		"***Darkvision***. You have Darkvision with a range of 60 feet.",
		"***Shifting***. As a Bonus Action, you can shape-shift to assume a more bestial appearance. This transformation lasts for 1 minute or until you revert to your normal appearance as a Bonus Action. When you shift, you gain Temporary Hit Points equal to 2 times your Proficiency Bonus. You can shift a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
		"Whenever you shift, you gain the benefit of one of the following options (choose when you select this species)",
		" **\u2022 Beasthide**. You gain 1d6 additional Temporary Hit Points. While shifted, you have a +1 bonus to your Armor Class.",
		" **\u2022 Longtooth**. When you shift and as a Bonus Action on your other turns while shifted, you can use your elongated fangs to make an Unarmed Strike. If you hit with this Unarmed Strike and deal damage, you can deal Piercing damage equal to 1d6 plus your Strength modifier, instead of the normal damage of an Unarmed Strike.",
		" **\u2022 Swiftstride**. While you are shifted, your Speed increases by 10 feet. Additionally, you can move up to 10 feet as a Reaction when a creature ends its turn within 5 feet of you. This reactive movement doesn't provoke Opportunity Attacks.",
		" **\u2022 Wildhunt**. While shifted, you have Advantage on Wisdom checks. Additionally, no creature within 30 feet of you can have Advantage on an attack roll against you unless you have the Incapacitated condition.",
	],
	// from ERftLW
	age: " reach young adulthood at age 10 and rarely live over 70",
	height: " are about 2-4 ft (small) or 4-7 ft (medium) tall (4'6\" + 2d8\")",
	weight: " weigh around 135 lb (90 + 2d8 \xD7 2d4 lb)",
	heightMetric: " are about 60-120 cm (small) or 140-180 cm (medium) tall (137 + 5d8 cm)",
	weightMetric: " weigh around 65 kg (40 + 5d8 \xD7 4d4 / 10 kg)",
};
AddSubRace("shifter", "beasthide", {
	regExpSearch: /^(?=.*shifter)(?=.*beast)(?=.*hide).*$/i,
	sortname: "Beasthide Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Beasthide Shifter**",
		"##\u25C6 Beasthide Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift a number of times equal to my Proficiency Bonus, and I regain all expended uses when I finish a Long Rest. When I shift, I gain Temporary Hit Points equal to 1d6 + 2 times my Proficiency Bonus. While shifted, I have " + (typePF ? "+1 AC." : "a +1 bonus to AC."),
	].concat(RaceList.shifter.trait),
	features: {
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Beasthide Shift",
			additional: ProficiencyBonusList.map(function (n) {
				return "1d6+" + 2 * n + " Temp HP";
			}),
		}),
	},
}, true);
AddSubRace("shifter", "longtooth", {
	regExpSearch: /^(?=.*shifter)(?=.*long)(?=.*(tooth|teeth)).*$/i,
	sortname: "Longtooth Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Longtooth Shifter**",
		"##\u25C6 Longtooth Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift a number of times equal to my Proficiency Bonus per Long Rest. When I shift, I gain Temporary Hit Points equal to 2 times my Proficiency Bonus. When I shift and as a Bonus Action while shifted, I can make an Unarmed Strike with my fangs that deals 1d6 Piercing damage.",
	].concat(RaceList.shifter.trait),
	features: {
		"longtooth": {
			name: "Longtooth Fangs",
			minlevel: 1,
			action: [["bonus action", ""]],
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*long)(?=.*(tooth|teeth|fang)).*$/i,
				name: "Longtooth Fangs",
				source: [["EFA", 37]],
				damage: [1, 6, "piercing"],
				description: "Only as a Bonus Action while shifted",
				selectNow: true,
			}],
		},
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Longtooth Shift",
		}),
	},
}, true);
AddSubRace("shifter", "swiftstride", {
	regExpSearch: /^(?=.*shifter)(?=.*swift)(?=.*stride).*$/i,
	sortname: "Swiftstride Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Swiftstride Shifter**",
		"##\u25C6 Swiftstride Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift my Proficiency Bonus times per Long Rest. When I shift, I gain Temporary Hit Points equal to 2 times my Proficiency Bonus. While shifted, I have +10 ft Speed, and as a Reaction when a creature ends its turn within 5 ft of me, I can move 10 ft without provoking Opportunity Attacks.",
	].concat(RaceList.shifter.trait),
	action: [["reaction", "Swiftstride (move 10 ft if shifted)"]],
	features: {
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Swiftstride Shift",
		}),
	},
}, true);
AddSubRace("shifter", "wildhunt", {
	regExpSearch: /^(?=.*shifter)(?=.*wild)(?=.*hunt).*$/i,
	sortname: "Wildhunt Shifter",
	source: [["EFA", 37]],
	trait: [
		"**Wildhunt Shifter**",
		"##\u25C6 Wildhunt Shifting##. As a Bonus Action, I can shape-shift to assume a more bestial appearance for 1 minute or until I revert back as a Bonus Action. I can shift my Proficiency Bonus times per Long Rest. When I shift, I gain Temporary Hit Points equal to 2 times my Proficiency Bonus. While shifted, I have Advantage on Wisdom checks, and no one within 30 ft of me can have Advantage on attacks against me unless I'm Incapacitated.",
	].concat(RaceList.shifter.trait),
	features: {
		"shifting": Object.assign({}, RaceList.shifter.features.shifting, {
			name: "Wildhunt Shift",
		}),
	},
}, true);
RaceList["warforged"] = {
	regExpSearch: /warforged/i,
	name: "Warforged",
	source: [["EFA", 38]],
	plural: "Warforged",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	skillstxt: "Choose any 1 skill",
	toolProfs: [["Any Tool", 1]],
	dmgres: ["Poison"],
	savetxt: {
		immune: ["Sleep magic"],
		adv_vs: ["Poisoned"],
	},
	extraAC: [{ mod: 1, text: "I gain a +1 bonus to Armor Class." }],
	trait: [
		"**Warforged** (Construct creature type)",
		"##\u25C6 Construct Resilience##. I have Resistance to Poison " + (typePF ? "damage " : "") + "and Advantage on " + (typePF ? "saving throws against being" : "saves against") + " Poisoned.",
		"##\u25C6 Integrated Protection##. I have +1 AC and " + (typePF ? "armor that I have donned" : "my armor") + " can't be removed against my will" + (typePF ? " while I'm alive." : "."),
		"##\u25C6 Sentry's Rest##. I don't need sleep and magic can't make me sleep. I can Long Rest in 6 hours of inactivity, " + (typePF ? "inert but conscious." : "in a motionless state where I appear inert but remain conscious."),
		"##\u25C6 Specialized Design##. I gain one skill and one tool proficiency" + (typePF ? "." : " of my choice."),
		"##\u25C6 Tireless##. I don't gain Exhaustion from dehydration, malnutrition, or suffocation.",
	],
	descriptionFull: [
		"***Construct Resilience***. You have Resistance to Poison damage. You also have Advantage on saving throws to avoid or end the Poisoned condition.",
		"***Integrated Protection***. You gain a +1 bonus to your Armor Class. In addition, armor you have donned can't be removed against your will while you're alive.",
		"***Sentry's Rest***. You don't need to sleep, and magic can't put you to sleep. You can finish a Long Rest in 6 hours if you spend those hours in an inactive, motionless state. During this time, you appear inert but remain conscious.",
		"***Specialized Design***. You gain one skill proficiency and one tool proficiency of your choice.",
		"***Tireless***. You don't gain Exhaustion levels from dehydration, malnutrition, or suffocation.",
	],
	// from ERftLW
	age: " typical are between two and thirty years old. The maximum warforged lifespan remains a mystery; so far, warforged have shown no signs of deterioration due to age. Warforged are immune to magical aging effects.",
	height: " are about 3-4 ft (small) or 6-8 ft (medium) tall (5'10\" + 2d6\")",
	weight: " weigh around 300 lb (270 + 2d6 \xD7 4 lb)",
	heightMetric: " are about 90-120 cm (small) or 185-210 cm (medium) tall (178 + 5d6 cm)",
	weightMetric: " weigh around 135 kg (125 + 5d6 \xD7 8 / 10 kg)",
};

// Feats - Dragonmark
EFA_functions = {
	// Prerequisite of the Dragonmark feats: the character can't have another Dragonmark feat
	noOtherDragonmark: function (sFeatKey) {
		for (var i = 0; i < CurrentFeats.known.length; i++) {
			var sKey = CurrentFeats.known[i];
			if (sKey && sKey !== sFeatKey && FeatsList[sKey] && /dragonmark/i.test(FeatsList[sKey].type)) return false;
		}
		return true;
	},
	// Processing the Spells of the Mark from Dragonmark feats in calcChanges.spellList
	applySpellsOfTheMark: function (sFeatKey, spList, spName, spType) {
		// If the Potent Dragonmark feat is present, the spells will be always prepared, so don't add them to anything but a bonus list
		var isBonusList = spType.indexOf("bonus") !== -1;
		if (!isBonusList && CurrentFeats.known.indexOf("potent dragonmark") !== -1) return;
		// Test if a list of spells is found
		var oFeat = FeatsList[sFeatKey];
		if (!oFeat || !oFeat.spellsOfTheMark) return;
		// Don't add if this is not a class spell list, a list of spells is already given, or this is for psionics
		var oCast = CurrentSpells[spName];
		if (!oCast || !ClassList[spName] || !oCast.factor || !oCast.list || spList.spells || spList.psionic) return;
		// If this is an 'Bonus spell', also test if it uses the class' spell list or not
		if (isBonusList && (!spList["class"] || (spList["class"].indexOf(spName) === -1 && spName !== "fighter" && spName !== "rogue"))) return;
		// Add the spells to the ones that can be selected
		spList.extraspells = spList.extraspells.concat(oFeat.spellsOfTheMark);
	},
};
FeatsList["aberrant dragonmark"] = {
	name: "Aberrant Dragonmark",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("aberrant dragonmark"); },
	description: typePF ? "***Fortitude (1/LR)***. As a Reaction when I fail Con save, add +1d4. ***Magic***. Sorcerer cantrip \x26 level 1 spell. Spell is always prepared and 1/SR cast without spell slot. ***Surge***. When I cast this spell, I can expend and roll 1 HD. Even: gain roll as Temp HP. Odd: deal roll Force damage to a creature in 30 ft (or me if none in range)." :
		"***Fortitude (1/LR)***. As a Reaction when I fail a Con save, I can add +1d4. ***Magic***. I know a Sorcerer cantrip and level 1 spell, which is always prepared and I can cast it without a spell slot 1/SR. ***Surge***. When I cast this spell, I can expend and roll 1 HD. Even: gain roll as Temp HP. Odd: deal roll Force damage to a creature within 30 ft (or to me if none in range).",
	descriptionFull: [
		"You gain the following benefits.",
		"***Aberrant Fortitude***. When you fail a Constitution saving throw, you can take a Reaction to roll 1d4 and add the number rolled to the save, potentially turning the failure into a success. Once you've used this benefit, you can't use it again until you finish a Long Rest.",
		"***Aberrant Magic***. You know one cantrip of your choice from the Sorcerer spell list. Also, choose a level 1 spell from that spell list. You always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Short or Long Rest. You can also cast this spell using any spell slots you have. Constitution is your spellcasting ability for this spell.",
		"***Aberrant Surge***. When you cast the level 1 spell from this feat, you can expend one of your Hit Point Dice and roll it. If you roll an even number, you gain a number of Temporary Hit Points equal to the number rolled. If you roll an odd number, one creature within 30 feet of you (not including you) takes Force damage equal to the number rolled. If no other creatures are in range, you take the damage.",
	],
	extraLimitedFeatures: [{
		name: "Aberrant Fortitude",
		usages: 1,
		recovery: "Long Rest",
		additional: "1d4",
	}],
	action: [["reaction", "Aberrant Fortitude"]],
	spellcastingAbility: 3,
	spellcastingBonus: [{
		name: "Sorcerer Cantrip",
		level: [0, 0],
		"class": ["sorcerer"],
	}, {
		name: "level 1 Sorcerer spell",
		level: [1, 1],
		"class": ["sorcerer"],
		firstCol: "oncesr+markedbox",
	}],
	removeeval: function () { RemoveFeat("Greater Aberrant Mark"); },
};
FeatsList["mark of detection"] = {
	name: "Mark of Detection",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of detection"); },
	description: "***Deductive Intuition***. I add +1d4 to " + (typePF ? "Int" : "Intelligence") + " (Investigation) and " + (typePF ? "Wis" : "Wisdom") + " (Insight) checks. ***Magical Detection***. I always have *Detect Magic* and *Detect Poison and Disease* prepared, and from level 3 also *See Invisibility*. I can cast each once per Long Rest without a spell slot. ***Spells of the Mark***. Add to my class spell lists.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Deductive Intuition***. When you make an Intelligence (Investigation) or Wisdom (Insight) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Magical Detection***. You always have the *Detect Magic* and *Detect Poison and Disease* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast these spells using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"When you reach character level 3, you also always have the *See Invisibility* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Detection Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Detect Evil and Good*, *Identify*"],
			["2", "*Detect Thoughts*, *Find Traps*"],
			["3", "*Clairvoyance*, *Nondetection*"],
			["4", "*Arcane Eye*, *Divination*"],
			["5", "*Legend Lore*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["detect magic", "detect poison and disease"],
		selection: ["detect magic", "detect poison and disease"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["see invisibility"],
		selection: ["see invisibility"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["detect evil and good", "identify", "detect thoughts", "find traps", "clairvoyance", "nondetection", "arcane eye", "divination", "legend lore"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of detection", spList, spName, spType);
			},
			"My Mark of Detection adds extra spells to the spell list(s) of my spellcasting class(es): *Detect Evil and Good*, *Identify*, *Detect Thoughts*, *Find Traps*, *Clairvoyance*, *Nondetection*, *Arcane Eye*, *Divination*, and *Legend Lore*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Detection"); },
};
FeatsList["mark of finding"] = {
	name: "Mark of Finding",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of finding"); },
	description: [
		"***Hunter's Intuition***. I can add +1d4 to Wisdom (Perception or Survival) checks.",
		"***Finder's Magic***. I always have *Hunter's Mark* prepared, and from level 3 also *Locate Object*. I can cast each once per Long Rest without a spell slot.",
		"***Spells of the Mark***. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Hunter's Intuition***. When you make a Wisdom (Perception or Survival) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Finder's Magic***. You always have the *Hunter's Mark* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Locate Object* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Finding Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Faerie Fire*, *Longstrider*"],
			["2", "*Locate Animals or Plants*, *Mind Spike*"],
			["3", "*Clairvoyance*, *Speak with Plants*"],
			["4", "*Divination*, *Locate Creature*"],
			["5", "*Commune with Nature*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["hunter's mark"],
		selection: ["hunter's mark"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["locate object"],
		selection: ["locate object"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["faerie fire", "longstrider", "locate animals or plants", "mind spike", "clairvoyance", "speak with plants", "divination", "locate creature", "commune with nature"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of finding", spList, spName, spType);
			},
			"My Mark of Finding adds extra spells to the spell list(s) of my spellcasting class(es): *Faerie Fire*, *Longstrider*, *Locate Animals or Plants*, *Mind Spike*, *Clairvoyance*, *Speak with Plants*, *Divination*, *Locate Creature*, and *Commune with Nature*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Finding"); },
};
FeatsList["mark of handling"] = {
	name: "Mark of Handling",
	source: [["EFA", 39]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of handling"); },
	description: "***Wild Intuition***. I add +1d4 to " + (typePF ? "Int" : "Intelligence") + " (Nature) and " + (typePF ? "Wis" : "Wisdom") + " (Animal Handling) checks. ***Primal Connection***. I always have *Animal Friendship* and *Speak with Animals* prepared. I can cast each " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot. From level 3, they can target a " + (typePF ? "Int \u22643 Monstrosity" : "Monstrosity with Intelligence 3 or less") + ". ***Spells of the Mark***. Add to my class spell lists.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Wild Intuition***. When you make an Intelligence (Nature) or Wisdom (Animal Handling) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Primal Connection***. You always have the *Animal Friendship* and *Speak with Animals* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast these spells using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Monstrous Connections***. When you reach character level 3, you can target a Monstrosity when you cast *Animal Friendship* or *Speak with Animals* if the creature's Intelligence score is 3 or lower.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Handling Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Command*, *Find Familiar*"],
			["2", "*Beast Sense*, *Calm Emotions*"],
			["3", "*Beacon of Hope*, *Conjure Animals*"],
			["4", "*Aura of Life*, *Dominate Beast*"],
			["5", "*Awaken*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["animal friendship", "speak with animals"],
		selection: ["animal friendship", "speak with animals"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["command", "find familiar", "beast sense", "calm emotions", "beacon of hope", "conjure animals", "aura of life", "dominate beast", "awaken"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of handling", spList, spName, spType);
			},
			"My Mark of Handling adds extra spells to the spell list(s) of my spellcasting class(es): *Command*, *Find Familiar*, *Beast Sense*, *Calm Emotions*, *Beacon of Hope*, *Conjure Animals*, *Aura of Life*, *Dominate Beast*, and *Awaken*.",
		],
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (classes.totallevel >= 3 && (spellKey === "animal friendship" || spellKey === "speak with animals") && spellObj.description === SpellsList[spellKey].description) {
					switch (spellKey) {
						case "animal friendship":
							spellObj.description = "1+1/SL Beast or Int \u22643 Monstrosity save or Charmed; ends if it is damaged by me or my allies";
							return true;
						case "speak with animals":
							spellObj.description = "Talk with Beasts and Int \u22643 Monstrosities; get info on locations/monsters/recent sights; can Influence";
							return true;
					}
				}
			},
			"When I reach character level 3, I can target a Monstrosity when I cast *Animal Friendship* or *Speak with Animals* if the creature's Intelligence score is 3 or lower.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Handling"); },
};
FeatsList["mark of healing"] = {
	name: "Mark of Healing",
	source: [["EFA", 40]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of healing"); },
	description: [
		"***Medical Intuition***. I add +1d4 to Wisdom (Medicine) checks and checks with a Herbalism Kit.",
		"***Healing Touch***. I always have *Cure Wounds* prepared, and from level 3 also *Lesser Restoration*. I can cast each once per Long Rest without a spell slot.",
		"***Spells of the Mark***. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Medical Intuition***. When you make a Wisdom (Medicine) check or an ability check using a Herbalism Kit, you can roll 1d4 and add the number rolled to the ability check.",
		"***Healing Touch***. You always have the *Cure Wounds* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Lesser Restoration* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Healing Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*False Life*, *Healing Word*"],
			["2", "*Arcane Vigor*, *Prayer of Healing*"],
			["3", "*Aura of Vitality*, *Mass Healing Word*"],
			["4", "*Aura of Life*, *Aura of Purity*"],
			["5", "*Greater Restoration*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["cure wounds"],
		selection: ["cure wounds"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["lesser restoration"],
		selection: ["lesser restoration"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["false life", "healing word", "arcane vigor", "prayer of healing", "aura of vitality", "mass healing word", "aura of life", "aura of purity", "greater restoration"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of healing", spList, spName, spType);
			},
			"My Mark of Healing adds extra spells to the spell list(s) of my spellcasting class(es): *False Life*, *Healing Word*, *Arcane Vigor*, *Prayer of Healing*, *Aura of Vitality*, *Mass Healing Word*, *Aura of Life*, *Aura of Purity*, and *Greater Restoration*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Healing"); },
};
FeatsList["mark of hospitality"] = {
	name: "Mark of Hospitality",
	source: [["EFA", 40]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of hospitality"); },
	description: (typePF ? "***Spells of the Mark***. Add to my class spell lists. " : "") + "***Ever Hospitable***. I add +1d4 to " + (typePF ? "Cha" : "Charisma") + " (Persuasion) checks and checks with Brewer's Supplies or Cook's Utensils. ***Innkeeper's Magic***. I always have *Purify Food and Drink* and *Unseen Servant* prepared, and " + (typePF ? "at" : "from") + " level 3 also *Calm Emotions*. I can cast each " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot." + (typePF ? "" : " ***Spells of the Mark***. Add to my class spell lists."),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ever Hospitable***. When you make a Charisma (Persuasion) check or an ability check using Brewer's Supplies or Cook's Utensils, you can roll 1d4 and add the number rolled to the ability check.",
		"***Innkeeper's Magic***. You always have the *Purify Food and Drink* and *Unseen Servant* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast these spells using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Calm Emotions* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Hospitality Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Goodberry*, *Sleep*"],
			["2", "*Aid*, *Enhance Ability*"],
			["3", "*Create Food and Water*, *Leomund's Tiny Hut*"],
			["4", "*Aura of Purity*, *Mordenkainen's Private Sanctum*"],
			["5", "*Hallow*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["purify food and drink", "unseen servant"],
		selection: ["purify food and drink", "unseen servant"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["calm emotions"],
		selection: ["calm emotions"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["goodberry", "sleep", "aid", "enhance ability", "create food and water", "leomund's tiny hut", "aura of purity", "mordenkainen's private sanctum", "hallow"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of hospitality", spList, spName, spType);
			},
			"My Mark of Hospitality adds extra spells to the spell list(s) of my spellcasting class(es): *Goodberry*, *Sleep*, *Aid*, *Enhance Ability*, *Create Food and Water*, *Leomund's Tiny Hut*, *Aura of Purity*, *Mordenkainen's Private Sanctum*, and *Hallow*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Hospitality"); },
};
FeatsList["mark of making"] = {
	name: "Mark of Making",
	source: [["EFA", 40]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of making"); },
	description: [
		"***Artisan's Intuition***. I add +1d4 to " + (typePF ? "Intelligence" : "Int") + " (Arcana) checks and checks with Artisan's Tools.",
		"***Spellsmith***. I know the *Mending* cantrip. I always have *Magic Weapon* prepared, which I can cast " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot.",
		"***Spells of the Mark***. Add to my class spell lists.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Artisan's Intuition***. When you make an Intelligence (Arcana) check or an ability check using Artisan's Tools, you can roll 1d4 and add the number rolled to the ability check.",
		"***Spellsmith***. You know the *Mending* cantrip. You also always have the *Magic Weapon* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Making Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Identify*, *Tenser's Floating Disk*"],
			["2", "*Continual Flame*, *Spiritual Weapon*"],
			["3", "*Conjure Barrage*, *Elemental Weapon*"],
			["4", "*Fabricate*, *Stone Shape*"],
			["5", "*Creation*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Cantrip",
		spells: ["mending"],
		selection: ["mending"],
	}, {
		name: "Prepared, 1/LR free",
		spells: ["magic weapon"],
		selection: ["magic weapon"],
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["identify", "tenser's floating disk", "continual flame", "spiritual weapon", "conjure barrage", "elemental weapon", "fabricate", "stone shape", "creation"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of making", spList, spName, spType);
			},
			"My Mark of Making adds extra spells to the spell list(s) of my spellcasting class(es): *Identify*, *Tenser's Floating Disk*, *Continual Flame*, *Spiritual Weapon*, *Conjure Barrage*, *Elemental Weapon*, *Fabricate*, *Stone Shape*, and *Creation*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Making"); },
};
FeatsList["mark of passage"] = {
	name: "Mark of Passage",
	source: [["EFA", 41]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of passage"); },
	description: [
		"***Courier's Speed***. My Speed increases by 5 ft.",
		"***Intuitive Motion***. I can add +1d4 to Strength (Athletics) and Dexterity (Acrobatics) checks." + (typePF ? " " : "\n") +
		"***Magical Passage***. I always have *Misty Step* prepared. I can cast it 1/LR without a spell slot.",
		"***Spells of the Mark***. Add to my class spell lists.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Courier's Speed***. Your Speed increases by 5 feet.",
		"***Intuitive Motion***. When you make a Strength (Athletics) or Dexterity (Acrobatics) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Magical Passage***. You always have the *Misty Step* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Passage Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Expeditious Retreat*, *Jump*"],
			["2", "*Find Steed*, *Pass without Trace*"],
			["3", "*Blink*, *Phantom Steed*"],
			["4", "*Dimension Door*, *Freedom of Movement*"],
			["5", "*Teleportation Circle*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["misty step"],
		selection: ["misty step"],
		firstCol: "oncelr+markedbox",
	}],
	speed: { walk: { spd: "+5", enc: "+5" } },
	spellsOfTheMark: ["expeditious retreat", "jump", "find steed", "pass without trace", "blink", "phantom steed", "dimension door", "freedom of movement", "teleportation circle"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of passage", spList, spName, spType);
			},
			"My Mark of Passage adds extra spells to the spell list(s) of my spellcasting class(es): *Expeditious Retreat*, *Jump*, *Find Steed*, *Pass without Trace*, *Blink*, *Phantom Steed*, *Dimension Door*, *Freedom of Movement*, and *Teleportation Circle*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Passage"); },
};
FeatsList["mark of scribing"] = {
	name: "Mark of Scribing",
	source: [["EFA", 41]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of scribing"); },
	description: [
		"***Gifted Scribe***. I add +1d4 to " + (typePF ? "Int" : "Intelligence") + " (History) and Calligrapher's Supplies checks.",
		"***Scribe's Insight***. I know the *Message* cantrip. I always have *Comprehend Languages* prepared, and from level 3 also *Magic Mouth*. I can cast each " + (typePF ? "1/LR" : "once per Long Rest") + " without a spell slot.",
		"***Spells of the Mark***. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Gifted Scribe***. When you make an Intelligence (History) check or an ability check using Calligrapher's Supplies, you can roll 1d4 and add the number rolled to the ability check.",
		"***Scribe's Insight***. You know the *Message* cantrip. You also always have the *Comprehend Languages* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Magic Mouth* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Scribing Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Command*, *Illusory Script*"],
			["2", "*Animal Messenger*, *Silence*"],
			["3", "*Sending*, *Tongues*"],
			["4", "*Arcane Eye*, *Confusion*"],
			["5", "*Dream*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Cantrip",
		spells: ["message"],
		selection: ["message"],
	}, {
		name: "Prepared, 1/LR free",
		spells: ["comprehend languages"],
		selection: ["comprehend languages"],
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["magic mouth"],
		selection: ["magic mouth"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["command", "illusory script", "animal messenger", "silence", "sending", "tongues", "arcane eye", "confusion", "dream"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of scribing", spList, spName, spType);
			},
			"My Mark of Scribing adds extra spells to the spell list(s) of my spellcasting class(es): *Command*, *Illusory Script*, *Animal Messenger*, *Silence*, *Sending*, *Tongues*, *Arcane Eye*, *Confusion*, and *Dream*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Scribing"); },
};
FeatsList["mark of sentinel"] = {
	name: "Mark of Sentinel",
	source: [["EFA", 41]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of sentinel"); },
	description: [
		"***Sentinel's Intuition***. I add +1d4 to " + (typePF ? "Wis" : "Wisdom") + " (Insight or Perception) checks.",
		"***Guardian's Shield***. I always have *Shield* prepared. I can cast it 1/LR without a spell slot." + (typePF ? " I add spells to my class spell lists." : ""),
		"***Vigilant Guardian (" + (typePF ? "PB" : "Prof B") + "/LR)***. As a Reaction when an attack hits a creature I see in 5 ft, I can swap places with it to be hit instead." + (typePF ? "" : " ***Spells of the Mark***. Add to my class spell lists."),
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Sentinel's Intuition***. When you make a Wisdom (Insight or Perception) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Guardian's Shield***. You always have the *Shield* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat).",
		"***Vigilant Guardian***. When a creature you can see within 5 feet of you is hit by an attack roll, you can take a Reaction to swap places with that creature, and you are hit by the attack instead. You can use this feature a number of times equal to your Proficiency Bonus and regain all expended uses when you finish a Long Rest.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Sentinel Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Compelled Duel*, *Shield of Faith*"],
			["2", "*Warding Bond*, *Zone of Truth*"],
			["3", "*Counterspell*, *Protection from Energy*"],
			["4", "*Death Ward*, *Guardian of Faith*"],
			["5", "*Bigby's Hand*"],
		],
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Mark of Sentinel (Vigilant Guardian)",
	action: [["reaction", ""]],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["shield"],
		selection: ["shield"],
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["compelled duel", "shield of faith", "warding bond", "zone of truth", "counterspell", "protection from energy", "death ward", "guardian of faith", "bigby's hand"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of sentinel", spList, spName, spType);
			},
			"My Mark of Sentinel adds extra spells to the spell list(s) of my spellcasting class(es): *Compelled Duel*, *Shield of Faith*, *Warding Bond*, *Zone of Truth*, *Counterspell*, *Protection from Energy*, *Death Ward*, *Guardian of Faith*, and *Bigby's Hand*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Sentinel"); },
};
FeatsList["mark of shadow"] = {
	name: "Mark of Shadow",
	source: [["EFA", 42]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of shadow"); },
	description: [
		"***Cunning Intuition***. I can add +1d4 to Dexterity (Stealth) " + (typePF ? "and" : "\x26") + " Charisma (Performance) checks.",
		"***Shape Shadows***. I know the *Minor Illusion* cantrip. I always have *Invisibility* prepared and can cast once per Long Rest without a spell slot.",
		"***Spells of the Mark***. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Cunning Intuition***. When you make a Dexterity (Stealth) or Charisma (Performance) check, you can roll 1d4 and add the number rolled to the ability check.",
		"***Shape Shadows***. You know the *Minor Illusion* cantrip. You also always have the *Invisibility* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Shadow Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Disguise Self*, *Silent Image*"],
			["2", "*Darkness*, *Pass without Trace*"],
			["3", "*Clairvoyance*, *Major Image*"],
			["4", "*Greater Invisibility*, *Hallucinatory Terrain*"],
			["5", "*Mislead*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Cantrip",
		spells: ["minor illusion"],
		selection: ["minor illusion"],
	}, {
		name: "Prepared, 1/LR free",
		spells: ["invisibility"],
		selection: ["invisibility"],
		firstCol: "oncelr+markedbox",
	}],
	spellsOfTheMark: ["disguise self", "silent image", "darkness", "pass without trace", "clairvoyance", "major image", "greater invisibility", "hallucinatory terrain", "mislead"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of shadow", spList, spName, spType);
			},
			"My Mark of Shadow adds extra spells to the spell list(s) of my spellcasting class(es): *Disguise Self*, *Silent Image*, *Darkness*, *Pass without Trace*, *Clairvoyance*, *Major Image*, *Greater Invisibility*, *Hallucinatory Terrain*, and *Mislead*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Shadow"); },
};
FeatsList["mark of storm"] = {
	name: "Mark of Storm",
	source: [["EFA", 42]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of storm"); },
	description: typePF ? "***Windwright's Intuition***. I add +1d4 to Dex (Acrobatics) and Navigator's Tools checks. ***Storm's Boon***. I have Lightning dmg Resistance. ***Storm Magic***. I know the *Thunderclap* cantrip. From level 3, I always have *Gust of Wind* prepared and can cast it 1/LR without a spell slot. ***Spells of the Mark***. Add to my class spells." : "***Windwright's Intuition***. I can add +1d4 to Dexterity (Acrobatics) checks and checks with Navigator's Tools. ***Storm's Boon***. I have Resistance to Lightning damage. ***Storm Magic***. I know the *Thunderclap* cantrip. From level 3, I always have *Gust of Wind* prepared and can cast it once per Long Rest without a spell slot. ***Spells of the Mark***. Add to my class spell lists.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Windwright's Intuition***. When you make a Dexterity (Acrobatics) check or an ability check using Navigator's Tools, you can roll 1d4 and add the number rolled to the ability check.",
		"***Storm's Boon***. You have Resistance to Lightning damage.",
		"***Storm Magic***. You know the *Thunderclap* cantrip. When you reach character level 3, you also always have the *Gust of Wind* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast it using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Storm Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Feather Fall*, *Fog Cloud*"],
			["2", "*Levitate*, *Shatter*"],
			["3", "*Sleet Storm*, *Wind Wall*"],
			["4", "*Conjure Minor Elementals*, *Control Water*"],
			["5", "*Conjure Elemental*"],
		],
	],
	dmgres: ["Lightning"],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Mark of Storm",
		spells: ["thunderclap"],
		selection: ["thunderclap"],
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["gust of wind"],
		selection: ["gust of wind"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["feather fall", "fog cloud", "levitate", "shatter", "sleet storm", "wind wall", "conjure minor elementals", "control water", "conjure elemental"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of storm", spList, spName, spType);
			},
			"My Mark of Storm adds extra spells to the spell list(s) of my spellcasting class(es): *Feather Fall*, *Fog Cloud*, *Levitate*, *Shatter*, *Sleet Storm*, *Wind Wall*, *Conjure Minor Elementals*, *Control Water*, and *Conjure Elemental*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Storm"); },
};
FeatsList["mark of warding"] = {
	name: "Mark of Warding",
	source: [["EFA", 42]],
	type: "dragonmark",
	prerequisite: "Eberron Campaign, Can't Have Another Dragonmark Feat",
	prereqeval: function (v) { return EFA_functions.noOtherDragonmark("mark of warding"); },
	description: [
		"***Warder's Intuition***. I add +1d4 to " + (typePF ? "Intelligence" : "Int") + " (Investigation) checks and checks with Thieves' Tools.",
		"***Wards and Seals***. I always have *Alarm* and *Mage Armor* prepared, and from level 3 also *Arcane Lock*. I can cast each once per Long Rest without a spell slot.",
		"***Spells of the Mark***. Add to my class spell lists.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Warder's Intuition***. When you make an Intelligence (Investigation) check or an ability check using Thieves' Tools, you can roll 1d4 and add the number rolled to the ability check.",
		"***Wards and Seals***. You always have the *Alarm* and *Mage Armor* spells prepared. You can cast each spell once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest.",
		"You can also cast these spells using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for these spells (choose when you select this feat).",
		"When you reach character level 3, you also always have the *Arcane Lock* spell prepared and can cast it the same way.",
		"***Spells of the Mark***. If you have the Spellcasting or Pact Magic class feature, the spells on the Mark of Warding Spells table are added to that feature's spell list.",
		[
			["Spell\nLevel", "Spells"],
			["1", "*Armor of Agathys*, *Sanctuary*"],
			["2", "*Knock*, *Nystul's Magic Aura*"],
			["3", "*Glyph of Warding*, *Magic Circle*"],
			["4", "*Leomund's Secret Chest*, *Mordenkainen's Faithful Hound*"],
			["5", "*Antilife Shell*"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["alarm", "mage armor"],
		selection: ["alarm", "mage armor"],
		times: 2,
		firstCol: "oncelr+markedbox",
	}, {
		name: "Prepared, 1/LR free (level 3)",
		spells: ["arcane lock"],
		selection: ["arcane lock"],
		firstCol: "oncelr+markedbox",
		times: [0, 0, 1],
	}],
	spellsOfTheMark: ["armor of agathys", "sanctuary", "knock", "nystul's magic aura", "glyph of warding", "magic circle", "leomund's secret chest", "mordenkainen's faithful hound", "antilife shell"],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				EFA_functions.applySpellsOfTheMark("mark of warding", spList, spName, spType);
			},
			"My Mark of Warding adds extra spells to the spell list(s) of my spellcasting class(es): *Armor of Agathys*, *Sanctuary*, *Knock*, *Nystul's Magic Aura*, *Glyph of Warding*, *Magic Circle*, *Leomund's Secret Chest*, *Mordenkainen's Faithful Hound*, and *Antilife Shell*.",
		],
	},
	removeeval: function () { RemoveFeat("Greater Mark of Warding"); },
};

// Feats - General (Greater Dragonmarks)
FeatsList["greater aberrant mark"] = {
	name: "Greater Aberrant Mark",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Aberrant Dragonmark Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("aberrant dragonmark") !== -1; },
	description: "***Improved Fortitude***. Aberrant Fortitude now adds +1d6 and recharges on a Short Rest. ***Mark of Inspiration (" + (typePF ? "Prof B/LR" : "Proficiency Bonus/Long Rest") + ")***. When I cast a cantrip, I can roll and expend 1 or 2 HD to gain " + (typePF ? "Temp HP" : "Temporary Hit Points") + " equal to the roll + my " + (typePF ? "Con" : "Constitution") + " mod and deal the roll as Force damage to a creature of my choice within 30 ft. [+1 " + (typePF ? "Con" : "Constitution") + "]",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution score by 1, to a maximum of 20.",
		"***Improved Fortitude***. When you use the Aberrant Fortitude benefit of your Aberrant Dragonmark feat, you can roll 1d6 instead of 1d4. You also now regain your use of Aberrant Fortitude whenever you finish a Short or Long Rest.",
		"***Mark of Inspiration***. When you cast a cantrip, you can roll one or two of your unexpended Hit Point Dice. You gain a number of Temporary Hit Points equal to the number rolled plus your Constitution modifier, and one creature of your choice within 30 feet of you (not including you) takes Force damage equal to the number rolled. Those dice are then expended.",
		"You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	scores: [0, 0, 1, 0, 0, 0],
	extraLimitedFeatures: [{
		name: "Gr. Aberrant Mark (Inspiration)",
		usages: "Proficiency Bonus per ",
		usagescalc: "event.value = How('Proficiency Bonus');",
		recovery: "Long Rest",
	}, {
		// Will overwrite the existing
		name: "Aberrant Fortitude",
		usages: 1,
		recovery: "Short Rest",
		additional: "1d6",
	}],
	removeeval: function () {
		// This has to be done through a timeout, because the removeeval is processed before the extraLimitedFeatures
		var tempTimeOut = app.setTimeOut('FeatsList["greater aberrant mark"].restoreAberrantDragonmarkExtraLimitedFeatures();', 250);
	},
	restoreAberrantDragonmarkExtraLimitedFeatures: function () {
		// Restore the Aberrant Fortitude limited feature if Aberrant Dragonmark is still present
		if (CurrentFeats.known.indexOf("aberrant dragonmark") !== -1) {
			processExtraLimitedFeatures(true, "Aberrant Dragonmark (feat)", FeatsList["aberrant dragonmark"].extraLimitedFeatures);
		};
	},
};
FeatsList["greater mark of detection"] = {
	name: "Greater Mark of Detection",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Mark of Detection Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of detection") !== -1; },
	description: [
		"***Improved Intuition***. Deductive Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"***Shared Detection***. When I cast *See Invisibility* with my Magical Detection without a spell slot, I can choose a creature I can see within 30 ft to also gain the spell's benefits for its duration.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Deductive Intuition benefit of your Mark of Detection feat, you can roll 1d6 instead of 1d4.",
		"***Shared Detection***. When you use the Magical Detection benefit of your Mark of Detection feat to cast *See Invisibility* without a spell slot, you can choose one creature you can see within 30 feet of yourself. That creature also gains the benefits of the spell for its duration.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of detection",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["see invisibility"],
			selection: ["see invisibility"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "see invisibility" || spName !== "mark of detection") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					var thirtyFeet = What("Unit System") === "metric" ? ConvertToMetric("30 ft", 0.5) : "30 ft";
					spellObj.description = spellObj.description.replace("See", "I and ally in " + thirtyFeet + " see").replace("creatures and objects", "crea and obj");
					return true;
				}
			},
			"When I use the Magical Detection benefit of my Mark of Detection feat to cast *See Invisibility* without a spell slot, I can choose one creature I can see within 30 ft of myself. That creature also gains the benefits of the spell for its duration.",
		],
	},
};
FeatsList["greater mark of finding"] = {
	name: "Greater Mark of Finding",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Mark of Finding Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of finding") !== -1; },
	description: [
		"***Improved Intuition***. Hunter's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"***Improved Finding***. When I cast *Hunter's Mark* with my Finder's Magic without a spell slot, its range is doubled and I can have the target not benefit from the Invisible condition for the duration.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Hunter's Intuition benefit of your Mark of Finding feat, you can roll 1d6 instead of 1d4.",
		"***Improved Finding***. When you use the Finder's Magic benefit of your Mark of Finding to cast *Hunter's Mark* without a spell slot, the range of the spell is doubled, and you can modify the spell so that the target can't benefit from the Invisible condition for the duration.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of finding",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["hunter's mark"],
			selection: ["hunter's mark"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "hunter's mark" || spName !== "mark of finding") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					spellObj.range = spellObj.range.replace(/\d+/, function (match) { return Number(match) * 2; });
					var descrRx = /((if )?0HP: Bns change( crea)?); SL3:8h; SL5:24h/i;
					spellObj.description = spellObj.description.replace(descrRx, "it can't Invisible; $1");
					spellObj.descriptionShorter = spellObj.descriptionShorter.replace(descrRx, "it can't Invisible; $1");
					return true;
				}
			},
			"When I use the Finder's Magic benefit of my Mark of Finding to cast *Hunter's Mark* without a spell slot, the range of the spell is doubled, and I can modify the spell so that the target can't benefit from the Invisible condition for the duration.",
		],
	},
};
FeatsList["greater mark of handling"] = {
	name: "Greater Mark of Handling",
	source: [["EFA", 43]],
	type: "general",
	prerequisite: "Level 4+, Mark of Handling Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of handling") !== -1; },
	description: (typePF ? "***Wild Intuition***. Uses 1d6." : "***Improved Intuition***. Wild Intuition uses 1d6.") + " ***" + (typePF ? "" : "Improved ") + "Handling***. After I hit " + (typePF ? "in melee" : "a melee attack") + " while on my mount, it can use a Reaction to move its Speed or attack once. ***Subdue Animal (Prof B/LR)***. As a Magic action, a Beast or Monstrosity I see " + (typePF ? "in" : "within") + " 30 ft must make a DC 10 Wis save (8+Wis+Prof B) or be Frightened until my next turn starts.",
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Wis Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Wild Intuition benefit of your Mark of Handling feat, you can roll 1d6 instead of 1d4.",
		"***Improved Handling***. While you are mounted, immediately after you hit a target within 5 feet of your mount with a melee attack roll, your mount can take a Reaction to move up to its Speed or take the Attack action to make one attack only (your choice).",
		"***Subdue Animal***. As a Magic action, you exert command over one Beast or Monstrosity you can see within 30 feet of yourself. The target must succeed on a Wisdom saving throw (DC 8 plus your Wisdom modifier and Proficiency Bonus) or have the Frightened condition until the start of your next turn. You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Handling (Subdue Animal)",
	action: [["action", ""]],
};
FeatsList["greater mark of healing"] = {
	name: "Greater Mark of Healing",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Healing Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of healing") !== -1; },
	description: [
		"***Improved Intuition***. Medical Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"***Improved Healing***. I can use Healing Touch to cast *Cure Wounds* without a spell slot a number of times equal to my Proficiency Bonus per Long Rest. When I cast *Cure Wounds*, I can treat any 1 or 2 rolled for the HP restored as a 3.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Medical Intuition benefit of your Mark of Healing feat, you can roll 1d6 instead of 1d4.",
		"***Improved Healing***. You can now use the Healing Touch benefit of your Mark of Healing feat to cast *Cure Wounds* without using a spell slot a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest. Additionally, when you cast *Cure Wounds* and roll dice to determine the number of Hit Points restored, you can treat any 1 or 2 on a roll as a 3.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Healing (Cure Wounds)",
};
FeatsList["greater mark of hospitality"] = {
	name: "Greater Mark of Hospitality",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Hospitality Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of hospitality") !== -1; },
	description: [
		"***Improved Intuition***. Ever Hospitable now adds +1d6" + (typePF ? ", not +1d4." : " instead of +1d4."),
		"***Improved Hospitality***. Once per Long Rest when I cast *Purify Food and Drink*, I can forgo its normal effect to instead refresh each creature of my choice within 30 ft. They each lose 1 level of Exhaustion and gain 2 Temporary " + (typePF ? "HP (Prof Bonus + ABI mod)." : "Hit Points (Prof Bonus + ABILITY mod)."),
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Ever Hospitable benefit of your Mark of Hospitality feat, you can roll 1d6 instead of 1d4.",
		"***Improved Hospitality***. When you cast *Purify Food and Drink*, you can modify the spell so that instead of its normal effect, each creature of your choice within 30 feet of you is refreshed. Each affected creature's Exhaustion level is reduced by 1, and the creature gains Temporary Hit Points equal to your Proficiency Bonus plus your Intelligence, Wisdom, or Charisma modifier (choose when you select this feat). Once you modify the spell with this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Hospitality (Improved Hospitality)",
	scorestxt: "+1 to one ability score of my choice",
	spellcastingBonusElsewhere: {
		addTo: "mark of hospitality",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["purify food and drink"],
			selection: ["purify food and drink"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "purify food and drink" || spName !== "mark of hospitality") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					var featChoice = CurrentFeats.choices[CurrentFeats.known.indexOf("greater mark of hospitality")];
					var oFeat = FeatsList["greater mark of hospitality"][featChoice];
					var abi = oFeat ? oFeat.name.replace(/.*\[(Int|Wis|Cha).*/, "$1") : "Wis";
					spellObj.ritual = false;
					spellObj.name = "Gr. " + spellObj.name;
					spellObj.description = "5-ft rad nonmagical food/drink no poison/rot, or all in 30 ft PB+" + abi + " mod Temp HP, -1 lvl Exhaustion";
					if (What("Unit System") === "metric") {
						spellObj.description = ConvertToMetric(spellObj.description, 0.5);
						if (!typePF) spellObj.description = spellObj.description.replace("Exhaustion", "Exhaust.");
					}
					return true;
				}
			},
			"When I cast *Purify Food and Drink*, I can modify the spell so that instead of its normal effect, each creature of my choice within 30 feet of me is refreshed. Each affected creature's Exhaustion level is reduced by 1, and the creature gains Temporary Hit Points equal to my Proficiency Bonus plus my Intelligence, Wisdom, or Charisma modifier (choose when I select this feat). Once I modify the spell with this benefit, I can't do so again until I finish a Long Rest.",
		],
	},
	choicesNotInMenu: true,
	choices: ["Add Intelligence modifier to Temp HP gained", "Add Wisdom modifier to Temp HP gained", "Add Charisma modifier to Temp HP gained"],
	"add intelligence modifier to temp hp gained": {
		name: "Greater Mark of Hospitality [Int THP]",
		calculate: 'var ability = "Intelligence"; var abi = ability.substring(0, 3); var tempHP = Number(What(abi + " Mod")) + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABILITY/g, ability).replace(/ABI/g, abi).replace(/\\d+ (Temporary (HP|Hit Points))/, tempHP + " $1");',
	},
	"add wisdom modifier to temp hp gained": {
		name: "Greater Mark of Hospitality [Wis THP]",
		calculate: 'var ability = "Wisdom"; var abi = ability.substring(0, 3); var tempHP = Number(What(abi + " Mod")) + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABILITY/g, ability).replace(/ABI/g, abi).replace(/\\d+ (Temporary (HP|Hit Points))/, tempHP + " $1");',
	},
	"add charisma modifier to temp hp gained": {
		name: "Greater Mark of Hospitality [Cha THP]",
		calculate: 'var ability = "Charisma"; var abi = ability.substring(0, 3); var tempHP = Number(What(abi + " Mod")) + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABILITY/g, ability).replace(/ABI/g, abi).replace(/\\d+ (Temporary (HP|Hit Points))/, tempHP + " $1");',
	},
};
FeatsList["greater mark of making"] = {
	name: "Greater Mark of Making",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Making Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of making") !== -1; },
	description: [
		"***Improved Intuition***. Artisan's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"***Improved Making***. When I use the Spellsmith benefit of my Mark of Making feat to cast *Magic Weapon* without a spell slot, I cast the spell as its level 3 version.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Artisan's Intuition benefit of your Mark of Making feat, you can roll 1d6 instead of 1d4.",
		"***Improved Making***. When you use the Spellsmith benefit of your Mark of Making feat to cast *Magic Weapon* without a spell slot, you cast the spell as its level 3 version.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of making",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["magic weapon"],
			selection: ["magic weapon"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "magic weapon" || spName !== "mark of making") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Gr. " + spellObj.name + " (lvl 3)";
					spellObj.description = spellObj.description.replace("+1", "+2").replace(/;? ?SL3.*/, "");
					return true;
				}
			},
			"When I use the Spellsmith benefit of my Mark of Making feat to cast *Magic Weapon* without a spell slot, I cast the spell as its level 3 version.",
		],
	},
};
FeatsList["greater mark of passage"] = {
	name: "Greater Mark of Passage",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Passage Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of passage") !== -1; },
	description: [
		"***Improved Intuition***. Intuitive Motion now adds +1d6" + (typePF ? ", not +1d4." : " instead of +1d4."),
		"***Improved Passage***. When I use Magical Passage to cast *Misty Step* without a spell slot, up to two willing creatures I can see within 30 ft can each use a Reaction to also teleport up to 30 ft to an empty space they can see.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Intuitive Motion benefit of your Mark of Passage feat, you can roll 1d6 instead of 1d4.",
		"***Improved Passage***. When you use the Magical Passage benefit of your Mark of Passage feat to cast *Misty Step* without a spell slot, you can also choose up to two willing creatures you can see within 30 feet of yourself before you teleport. Each target can then take a Reaction to also teleport up to 30 feet to an unoccupied space it can see.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of passage",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["misty step"],
			selection: ["misty step"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "misty step" || spName !== "mark of passage") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					var thirtyFeet = What("Unit System") === "metric" ? ConvertToMetric("30 ft", 0.5) : "30 ft";
					spellObj.description = spellObj.description.replace("unoccupied", "empty") + "; 2 willing crea I see in " + thirtyFeet + " can React to do the same";
					return true;
				}
			},
			"When I use the Magical Passage benefit of my Mark of Passage feat to cast *Misty Step* without a spell slot, I can also choose up to two willing creatures I can see within 30 ft of myself before I teleport. Each target can then take a Reaction to also teleport up to 30 ft to an unoccupied space it can see.",
		],
	},
};
FeatsList["greater mark of scribing"] = {
	name: "Greater Mark of Scribing",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Scribing Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of scribing") !== -1; },
	description: [
		"***Improved Intuition***. Gifted Scribe now adds +1d6" + (typePF ? ", not +1d4." : " instead of +1d4."),
		"***Inspired Scribing***. Once per Long Rest when I cast *Comprehend Languages*, I can choose three willing creatures I see within 30 ft to also gain its benefits, and we can communicate telepathically within 1 mile of each other for its duration.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Gifted Scribe benefit of your Mark of Scribing feat, you can roll 1d6 instead of 1d4.",
		"***Inspired Scribing***. When you cast *Comprehend Languages*, you can modify the spell to encompass up to three willing creatures you can see within 30 feet of yourself. Each chosen creature also gains the benefits of the spell for the duration. In addition, for the duration of the spell, you and the chosen creatures can communicate telepathically with each other while within 1 mile of each other. Once you modify the spell with this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Scribing (Inspired Scribing)",
};
FeatsList["greater mark of sentinel"] = {
	name: "Greater Mark of Sentinel",
	source: [["EFA", 44]],
	type: "general",
	prerequisite: "Level 4+, Mark of Sentinel Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of sentinel") !== -1; },
	description: [
		"***Improved Intuition***. Sentinel's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"***Improved Sentinel***. When I use my Vigilant Guardian benefit of my Mark of Sentinel feat, I can also make one attack with a weapon or an Unarmed Strike as part of that same Reaction.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Sentinel's Intuition benefit of your Mark of Sentinel feat, you can roll 1d6 instead of 1d4.",
		"***Improved Sentinel***. When you use the Vigilant Guardian benefit of your Mark of Sentinel feat, you can also make one attack with a weapon or an Unarmed Strike as part of that same Reaction.",
	],
};
FeatsList["greater mark of shadow"] = {
	name: "Greater Mark of Shadow",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Mark of Shadow Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of shadow") !== -1; },
	description: [
		"***Improved Intuition***. Cunning Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"***Improved Shadow***. When I use the Shape Shadows benefit of my Mark of Shadow feat to cast *Invisibility* without a spell slot, I cast the spell as its level 3 version.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Cunning Intuition benefit of your Mark of Shadow feat, you can roll 1d6 instead of 1d4.",
		"***Improved Shadow***. When you use the Shape Shadows benefit of your Mark of Shadow feat to cast *Invisibility* without a spell slot, you cast the spell as its level 3 version.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of shadow",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["invisibility"],
			selection: ["invisibility"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "invisibility" || spName !== "mark of shadow") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater Mark " + spellObj.name;
					spellObj.description = spellObj.description.replace("1+1/SL", "2");
					return true;
				}
			},
			"When I use the Shape Shadows benefit of my Mark of Shadow feat to cast *Invisibility* without a spell slot, I cast the spell as its level 3 version.",
		],
	},
};
FeatsList["greater mark of storm"] = {
	name: "Greater Mark of Storm",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Mark of Storm Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of storm") !== -1; },
	description: [
		"***Improved Intuition***. Windwright's Intuition now adds " + (typePF ? "d6 not d4." : "+1d6 instead of +1d4."),
		"***Improved Storm***. When I use the Storm Magic benefit of my Mark of Storm feat to cast *Gust of Wind* without a spell slot, I also gain a Fly Speed of 60 ft for the duration of the spell.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Windwright's Intuition benefit of your Mark of Storm feat, you can roll 1d6 instead of 1d4.",
		"***Improved Storm***. When you use the Storm Magic benefit of your Mark of Storm feat to cast *Gust of Wind* without a spell slot, you also gain a Fly Speed of 60 feet for the duration of the spell.",
	],
	spellcastingBonusElsewhere: {
		addTo: "mark of storm",
		spellcastingBonus: [{
			name: "Greater Dragonmark",
			spells: ["gust of wind"],
			selection: ["gust of wind"],
			firstCol: "oncelr",
		}],
	},
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey !== "gust of wind" || spName !== "mark of storm") return;
				spellObj.firstCol = isDuplicate ? "markedbox" : "oncelr";
				if (!isDuplicate) {
					spellObj.name = "Greater " + spellObj.name;
					spellObj.description = "60 ft long, 10 ft wide wind line; all in cast/end save or push 15 ft; Bns change direction; I 60 ft Fly Spd";
					if (What("Unit System") === "metric") {
						spellObj.description = ConvertToMetric(spellObj.description, 0.5);
						if (!typePF) spellObj.description = spellObj.description.replace(/(\d) m\b/g, "$1m");
					}
					return true;
				}
			},
			"When I use the Storm Magic benefit of my Mark of Storm feat to cast *Gust of Wind* without a spell slot, I also gain a Fly Speed of 60 ft for the duration of the spell.",
		],
	},
};
FeatsList["greater mark of warding"] = {
	name: "Greater Mark of Warding",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Mark of Warding Feat",
	prereqeval: function (v) { return v.characterLevel >= 4 && CurrentFeats.known.indexOf("mark of warding") !== -1; },
	description: [
		"***Improved Intuition***. Warder's Intuition now adds " + (typePF ? "1d6, not 1d4." : "+1d6 instead of +1d4."),
		"***Improved Warding (Proficiency Bonus per Long Rest)***. As a Reaction when a creature makes an attack against me or a creature I can see within 30 ft, I can impose Disadvantage on that attack roll.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 20.",
		"***Improved Intuition***. When you use the Warder's Intuition benefit of your Mark of Warding feat, you can roll 1d6 instead of 1d4.",
		"***Improved Warding***. When a creature makes an attack roll against you or a creature you can see within 30 feet of yourself, you can take a Reaction to impose Disadvantage on that roll. You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Gr. Mark of Warding (Improved Warding)",
	action: [["reaction", ""]],
};

// Feats - General
FeatsList["potent dragonmark"] = {
	name: "Potent Dragonmark",
	source: [["EFA", 45]],
	type: "general",
	prerequisite: "Level 4+, Any Dragonmark Feat",
	prereqeval: function (v) {
		if (v.characterLevel < 4) return false;
		for (var i = 0; i < CurrentFeats.known.length; i++) {
			if (FeatsList[CurrentFeats.known[i]] && FeatsList[CurrentFeats.known[i]].type === "dragonmark") return true;
		}
		return false;
	},
	description: "***Dragonmark Preparation***. I always have the Dragonmark's Spells of the Mark prepared. ***Dragonmark Spellcasting***. I have an extra spell slot that I can use only for prepared spells from my Dragonmark" + (typePF ? "" : " feat") + " or this feat. The spell slot" + (typePF ? "" : "'s level") + " is half my level (round up, max level 5) and I regain it after a Short Rest" + (typePF ? "." : " (see Limited Features)."),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase the spellcasting ability score used by your Dragonmark feat by 1, to a maximum of 20.",
		"***Dragonmark Preparation***. You always have the spells on your Spells of the Mark list (if any) prepared.",
		"***Dragonmark Spellcasting***. You have one extra spell slot to cast the spells granted by your Dragonmark feat. The spell slot's level is half your level (round up), to a maximum of level 5. You regain the expended slot when you finish a Short or Long Rest. You can use this spell slot to cast only a spell you have prepared because of your Dragonmark feat or the Dragonmark Preparation benefit of this feat.",
	],
	usages: 1,
	recovery: "Short Rest",
	limfeaname: "Dragonmark Spell Slot",
	additional: levels.map(function (n) {
		return "level " + Math.min(5, Math.ceil(n / 2));
	}),
	selfChoosing: function () {
		for (var i = 0; i < CurrentFeats.known.length; i++) {
			var sKey = CurrentFeats.known[i];
			if (FeatsList[sKey] && /dragonmark/i.test(FeatsList[sKey].type) && CurrentSpells[sKey] && CurrentSpells[sKey].ability) {
				return AbilityScores.names[CurrentSpells[sKey].ability - 1];
			}
		}
	},
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				var FUNCTS = FeatsList["potent dragonmark"].spellsOfTheMarkFunctions;
				// Only do something for the Spellcasting or Pact Magic feature of a class
				if (!FUNCTS.isClassCaster(spName)) return;
				// (Re)apply the Spells of the Mark. Even for bonus lists, as this could be the first time this function is called for a caster
				if (FUNCTS.sync(spName)) SetStringifieds("spells");
				// Don't change the list if there are no Spells of the Mark, a list of spells is already given, this is a bonus list, or this is for psionics
				var oCast = CurrentSpells[spName];
				if (!oCast.spellsOfTheMark || spList.spells || spList.psionic || spType.indexOf("bonus") !== -1) return;
				if (/list/i.test(spType)) {
					// List caster: add them to the list too, so that they still appear on the generated spell sheet if the sheet read `extra` before this function updated it.
					// If they are also in `extra`, they will be in `notspells` and thus not added twice. calcChanges.spellAdd marks them as Always Prepared if the sheet doesn't.
					FUNCTS.addToList(spList, "extraspells", oCast.spellsOfTheMark);
				} else {
					// Known/spellbook caster: they are always prepared, so they shouldn't be selectable as spells known / spellbook spells
					FUNCTS.addToList(spList, "notspells", oCast.spellsOfTheMark);
					// The class' original `extra` spells were options to select from, so add them to the list instead (see `sync`)
					if (oCast.spellsOfTheMarkOptions) FUNCTS.addToList(spList, "extraspells", oCast.spellsOfTheMarkOptions);
				}
			},
			"I always have the spells on my Spells of the Mark list (if any) prepared.",
		],
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				// Only for Spells of the Mark that are not bonus spells (bonus spells have their own first column)
				var oCast = CurrentSpells[spName];
				if (isBonusSpell || !oCast || !oCast.spellsOfTheMark || oCast.spellsOfTheMark.indexOf(spellKey) === -1) return;
				// Only change an (un)checked box, not something like "atwill" or "oncelr", nor something that is already "markedbox",
				// only for list and spellbook casters, as known casters have no column for preparing spells,
				// and not if the spell sheet only shows prepared spells, as the sheet doesn't mark Always Prepared spells then either.
				if (!/^(checkbox|checkedbox)$/.test(spellObj.firstCol) || !/list|book/i.test(oCast.typeSp) || oCast.typeList === 3) return;
				spellObj.firstCol = "markedbox";
				return true;
			},
			"I always have the spells on my Spells of the Mark list (if any) prepared.",
		],
	},
	eval: function () {
		// Apply the Spells of the Mark to every class' `extra` right away, as the spellList function might not run before the spell sheet generation uses `extra`
		FeatsList["potent dragonmark"].spellsOfTheMarkFunctions.syncAll();
	},
	removeeval: function () {
		// Restore `extra` and `extraSpecial` of every class to what the sheet set them to
		FeatsList["potent dragonmark"].spellsOfTheMarkFunctions.syncAll(true);
	},
	spellsOfTheMarkFunctions: {
		// Get the Spells of the Mark of the first Dragonmark feat that has them
		getSpellsOfTheMark: function () {
			for (var i = 0; i < CurrentFeats.known.length; i++) {
				var oFeat = FeatsList[CurrentFeats.known[i]];
				if (oFeat && oFeat.spellsOfTheMark) return oFeat.spellsOfTheMark;
			}
			return false;
		},
		// Whether this CurrentSpells entry is the Spellcasting or Pact Magic feature of a class
		isClassCaster: function (sCast) {
			var oCast = CurrentSpells[sCast];
			return !!(oCast && ClassList[sCast] && oCast.factor && oCast.list);
		},
		// Get `extra` or `extraSpecial` the way the sheet set them, ignoring changes made by this feat.
		// This uses the same logic as processSpellcastingExtra(), which is the only function that sets these attributes.
		getNative: function (oCast, sAttr) {
			var oRem = oCast[sAttr + "Rem"];
			if (!oRem) return undefined;
			var aKeys = Object.keys(oRem).sort().reverse();
			return aKeys.length ? oRem[aKeys[0]] : undefined;
		},
		// Set or delete an attribute
		setAttr: function (oCast, sAttr, value) {
			if (value === undefined) {
				delete oCast[sAttr];
			} else {
				oCast[sAttr] = value;
			}
		},
		// Get state to compare
		getState: function (oCast) {
			return [
				oCast.extra,
				oCast.extraSpecial,
				oCast.spellsOfTheMark,
				oCast.spellsOfTheMarkOptions,
			].map(String).join("|");
		},
		// Add spells to an attribute of a common spell list object
		addToList: function (spList, sAttr, aSpells) {
			spList[sAttr] = (spList[sAttr] ? spList[sAttr] : []).concat(aSpells);
		},
		// Set `extra` and `extraSpecial` of class CurrentSpells entries so the Spells of the Mark are always prepared
		// This can be run as often as needed, as all is derived from native states
		// Returns true if something changed
		sync: function (sCast, bRemove) {
			var oCast = CurrentSpells[sCast];
			if (!oCast) return false;
			var aMark = bRemove || !this.isClassCaster(sCast) ? false : this.getSpellsOfTheMark();
			// Nothing to apply and nothing applied before, so leave this caster alone
			if (!aMark && !oCast.spellsOfTheMark) return false;
			var sBefore = this.getState(oCast);
			var aNatExtra = this.getNative(oCast, "extra");
			var bNatSpecial = this.getNative(oCast, "extraSpecial");
			if (aMark) {
				aMark = aMark.slice(); // a copy, so FeatsList is never changed
				var aExtra, aOptions;
				var bSpecial = bNatSpecial;
				var aNatOther = !aNatExtra ? [] : aNatExtra.filter(function (n) {
					return aMark.indexOf(n) === -1;
				});
				if (/list/i.test(oCast.typeSp)) {
					// List casters have the extra spells on the spell sheet regardless of extraSpecial. If they aren't always prepared, calcChanges.spellAdd will correct that
					aExtra = aNatOther.concat(aMark);
				} else if (!aNatExtra || !aNatExtra.length || bNatSpecial) {
					// Known/spellbook caster without `extra` spells or with `extraSpecial == true` have no conflict
					aExtra = aNatOther.concat(aMark);
					bSpecial = true;
				} else {
					// Known/spellbook caster with `extra` spells and `extraSpecial == false` (a 5e warlocks) require special attention
					// `extra` is ony the Spells of the Mark with `extraSpecial == true`
					// Original `extra` spells will be handled by calcChanges.spellList
					aExtra = aMark;
					bSpecial = true;
					aOptions = aNatOther.length ? aNatOther : undefined;
				}
				oCast.extra = aExtra;
				oCast.extraSpecial = bSpecial;
				oCast.spellsOfTheMark = aMark;
				oCast.spellsOfTheMarkOptions = aOptions;
			} else {
				oCast.extra = aNatExtra;
				oCast.extraSpecial = bNatSpecial;
				delete oCast.spellsOfTheMark;
				delete oCast.spellsOfTheMarkOptions;
			}
			return sBefore !== this.getState(oCast);
		},
		// Run `sync` for all CurrentSpells entries and save the changes
		syncAll: function (bRemove) {
			var bChanged = false;
			for (var sCast in CurrentSpells) {
				if (this.sync(sCast, bRemove)) bChanged = true;
			}
			if (bChanged) {
				SetStringifieds("spells");
				CurrentUpdates.types.push("spells");
			}
		},
	},
};

// Feats - Epic Boon
FeatsList["boon of siberys"] = {
	name: "Boon of Siberys",
	source: [["EFA", 45]],
	type: "epic boon",
	prerequisite: "Level 19+, Eberron Campaign",
	prereqeval: function (v) { return v.characterLevel >= 19; },
	description: [
		"When I gain this feat, I choose a level 8 or lower Sorcerer spell or a spell from the feat's table, and Intelligence, Wisdom, or Charisma as my spellcasting ability for it.",
		"I always have this spell prepared and can cast it once per Short Rest without a spell slot or spell components.",
	].join("\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Aberrant Magic***. Choose a level 8 or lower spell from the Sorcerer spell list or a spell from the Siberys Dragonmark Spells table (the table includes dragonmark suggestions if you'd like to associate a spell with one of the marks). You always have that spell prepared. You can cast it once without a spell slot or spell components, and you regain the ability to cast it in that way when you finish a Short or Long Rest. You can also cast this spell using any spell slots you have of the appropriate level. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you gain this feat).",
		[
			["Spell", "", "Suggested Dragonmark"],
			["*Animal Shapes*", "Handling"],
			["*Control Weather*", "Storm"],
			["*Demiplane*", "Making"],
			["*Heroes' Feast*", "Hospitality"],
			["*Maze*", "", "Warding"],
			["*Mind Blank*", "Sentinel"],
			["*Plane Shift*", "Passage"],
			["*Project Image*", "Shadow"],
			["*Regenerate*", "Healing"],
			["*Symbol*", "", "Scribing"],
			["*Teleport*", "", "Finding"],
			["*True Seeing*", "Detection"],
		],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Aberrant Magic",
		"class": "sorcerer",
		level: [1, 8],
		extraspells: ["animal shapes", "control weather", "demiplane", "heroes' feast", "maze", "mind blank", "plane shift", "project image", "regenerate", "symbol", "teleport", "true seeing"],
		firstCol: "oncesr+markedbox",
	}],
};

[ // Add ability score choices to the feats
	{ key: "greater mark of detection" },
	{ key: "greater mark of finding" },
	{ key: "greater mark of handling", bAddDescriptionAbbreviations: true },
	{ key: "greater mark of healing", bAddDescriptionAbbreviations: typePF },
	{ key: "greater mark of making" },
	{ key: "greater mark of passage" },
	{ key: "greater mark of scribing" },
	{ key: "greater mark of sentinel" },
	{ key: "greater mark of shadow" },
	{ key: "greater mark of storm" },
	{ key: "greater mark of warding" },
	{ key: "potent dragonmark", bAddDescriptionAbbreviations: typePF, abilities: ["Intelligence", "Wisdom", "Charisma"] },
	{ key: "boon of siberys", iScoresMaximum: 30, bAddNameAbbreviations: false },
].forEach(function (entry) {
	if (entry.bAddNameAbbreviations === undefined) entry.bAddNameAbbreviations = typePF;
	addAbilityScoreChoicesToFeat(FeatsList[entry.key], entry.abilities, entry.iScoresMaximum, entry.bAddNameAbbreviations, entry.bAddDescriptionAbbreviations);
});

// Supernatural Gifts - Charm
var EFA_charms = {
	manifestZone: [
		"A Bastion with a Manifest Zone is infused with the planar energy of one of Eberron's planes of existence. Choose the plane when you build this facility.",
		"***Empower: Manifest Charm***. When you issue the Empower order to this facility, the facility's hireling conducts magical rites for the next 7 days. At the end of that period, you gain a special Charm (see \"Supernatural Gifts\" in the *Dungeon Master's Guide*) a Manifest Charm, which lasts until you use it. You don't need to be in the Bastion while the rites are performed to gain their benefit. The effects of the Charm depend on the facility's linked plane:",
	],
	museum: "Your Museum contains one treasure that gives you a magical Charm (see \"Supernatural Gifts\" in the *Dungeon Master's Guide*) when you spend 7 days studying it and then finish a Long Rest in your Bastion. The Charm lasts for 7 days or until you use it. You can't gain another Charm from this facility while you still have one. The effect of the Charm depends on the origin of the treasure in your Museum. You can choose one of the following options (your DM might make more options available or limit the existing options based on your past expeditions):",
	spellChanges: {
		components: "",
		compMaterial: "Spells cast from a Charm require no spell components.",
		changes: "If a Charm lets a character cast a spell, the character can do so without expending a spell slot or providing any spell components.",
	},
};
FeatsList["manifest zone charm"] = {
	name: "Charm from Manifest Zone",
	sortname: "Manifest Zone Charm (Manifest Charm)",
	nameAlt: "Manifest Charm",
	source: [["EFA", 49]],
	type: "supernatural gift (charm)",
	choicesNotInMenu: true,
	choices: ["Daanvi, the Perfect Order", "Dolurrh, the Realm of the Dead", "Fernia, the Sea of Fire", "Irian, the Eternal Dawn", "Lamannia, the Twilight Forest", "Mabar, the Endless Night", "Risia, the Plain of Ice", "Shavarath, the Battleground", "Syrania, the Azure Sky", "Thelanis, the Faerie Court", "Xoriat, the Realm of Delirium"],
	"daanvi, the perfect order": {
		name: "Manifest Charm of Daanvi, the Perfect Order",
		source: [["EFA", 50]],
		description: "I can expend the Charm (no action required) to end the Blinded, Deafened, Paralyzed, or Poisoned condition on myself.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Daanvi, the Perfect Order**. You can expend the Charm (no action required) to end the Blinded, Deafened, Paralyzed, or Poisoned condition on yourself.",
		]),
	},
	"dolurrh, the realm of the dead": {
		name: "Manifest Charm of Dolurrh, the Realm of the Dead",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell from the Necromancy school, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Dolurrh, the Realm of the Dead**. When you use a spell slot to cast a spell from the Necromancy school, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"fernia, the sea of fire": {
		name: "Manifest Charm of Fernia, the Sea of Fire",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that deals Fire damage, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Fernia, the Sea of Fire**. When you use a spell slot to cast a spell that deals Fire damage, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"irian, the eternal dawn": {
		name: "Manifest Charm of Irian, the Eternal Dawn",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that restores Hit Points or deals Radiant damage, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Irian, the Eternal Dawn**. When you use a spell slot to cast a spell that restores Hit Points or deals Radiant damage, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"lamannia, the twilight forest": {
		name: "Manifest Charm of Lamannia, the Twilight Forest",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that conjures or summons a Beast, Elemental, or Fey (such as *Conjure Animals*, *Find Steed*, or *Summon Fey*), I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Lamannia, the Twilight Forest**. When you use a spell slot to cast a spell that conjures or summons a Beast, an Elemental, or a Fey (including *Conjure Animals*, *Conjure Elemental*, *Conjure Fey*, *Conjure Minor Elementals*, *Conjure Woodland Beings*, *Find Steed*, *Summon Beast*, *Summon Elemental*, or *Summon Fey*), you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"mabar, the endless night": {
		name: "Manifest Charm of Mabar, the Endless Night",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that animates or summons an Undead (including *Animate Dead*, *Create Undead*, and *Summon Undead*), I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Mabar, the Endless Night**. When you use a spell slot to cast a spell that animates or summons an Undead (including *Animate Dead*, *Create Undead*, or *Summon Undead*), you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"risia, the plain of ice": {
		name: "Manifest Charm of Risia, the Plain of Ice",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell that deals Cold damage, I can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Risia, the Plain of Ice**. When you use a spell slot to cast a spell that deals Cold damage, you can expend the Charm (no action required) to treat the spell as if it were cast using a spell slot 1 level above the slot expended.",
		]),
	},
	"shavarath, the battleground": {
		name: "Manifest Charm of Shavarath, the Battleground",
		source: [["EFA", 50]],
		description: "When I score a Critical Hit, I can expend the Charm (no action required) to deal an extra 10 damage of one of the types dealt by the attack.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Shavarath, the Battleground**. When you score a Critical Hit, you can expend the Charm (no action required) to deal an extra 10 damage of one of the types dealt by the attack.",
		]),
	},
	"syrania, the azure sky": {
		name: "Manifest Charm of Syrania, the Azure Sky",
		source: [["EFA", 50]],
		description: "I can expend the Charm as a Bonus Action to gain a Fly Speed equal to my Speed for 1 minute.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Syrania, the Azure Sky**. You can expend the Charm as a Bonus Action to gain a Fly Speed equal to your Speed for 1 minute.",
		]),
		action: [["bonus action", ""]],
	},
	"thelanis, the faerie court": {
		name: "Manifest Charm of Thelanis, the Faerie Court",
		source: [["EFA", 50]],
		description: "When I cast a spell from the Enchantment or Illusion school, I can expend the Charm (no action required) to give one target of the spell Disadvantage on its saving throw against the spell.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Thelanis, the Faerie Court**. When you cast a spell from the Enchantment or Illusion school, you can expend the Charm (no action required) to give one target of the spell Disadvantage on its saving throw against the spell.",
		]),
	},
	"xoriat, the realm of delirium": {
		name: "Manifest Charm of Xoriat, the Realm of Delirium",
		source: [["EFA", 50]],
		description: "When I use a spell slot to cast a spell, I can expend the Charm (no action required) to roll on the Wild Magic Surge table in the *Player's Handbook*.",
		descriptionFull: EFA_charms.manifestZone.concat([
			"**Xoriat, the Realm of Delirium**. When you use a spell slot to cast a spell, you can expend the Charm (no action required) to roll on the Wild Magic Surge table in the *Player's Handbook*.",
		]),
	},
};
FeatsList["museum charm"] = {
	name: "Charm from Museum",
	sortname: "Museum Charm",
	source: [["EFA", 51]],
	type: "supernatural gift (charm)",
	choicesNotInMenu: true,
	choices: ["Charm of Argonnessen", "Charm of Ashtakala", "Charm of Dhakaan", "Charm of Khyber", "Charm of Xen'drik"],
	"charm of argonnessen": {
		name: "Charm of Argonnessen (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know Draconic. I can expend the Charm to cast *Dragon's Breath* (level 4 version), targeting myself only.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Argonnessen**. While you have this Charm, you know Draconic. You can expend the Charm to cast *Dragon's Breath* (level 4 version), targeting yourself only.",
		],
		languageProfs: ["Draconic"],
		spellFirstColTitle: "Us",
		spellcastingAbility: "class", // assumption, not clear in RAW
		spellcastingBonus: [{
			name: "One-time use",
			spells: ["dragon's breath"],
			selection: ["dragon's breath"],
			firstCol: "checkbox",
		}],
		spellChanges: {
			"dragon's breath": Object.assign({}, EFA_charms.spellChanges, {
				nameShort: "Dragon's Breath (level 4)",
				range: "Self",
				description: "Action to breathe 15-ft Cone, all crea 5d6 Acid/Cold/Fire/Lightn./Poison dmg; save half",
				descriptionShorter: false,
				changes: "Cast as if using a level 4 spell slot, but can only target myself. " + EFA_charms.spellChanges.changes,
			}),
		},
	},
	"charm of ashtakala": {
		name: "Charm of Ashtakala (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know Abyssal and Infernal. I can expend the Charm to cast *Ray of Sickness* (level 4 version).",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Ashtakala**. While you have this Charm, you know Abyssal and Infernal. You can expend the Charm to cast *Ray of Sickness* (level 4 version).",
		],
		languageProfs: ["Abyssal", "Infernal"],
		spellFirstColTitle: "Us",
		spellcastingAbility: "class", // assumption, not clear in RAW
		spellcastingBonus: [{
			name: "One-time use",
			spells: ["ray of sickness"],
			selection: ["ray of sickness"],
			firstCol: "checkbox",
		}],
		spellChanges: {
			"ray of sickness": Object.assign({}, EFA_charms.spellChanges, {
				nameShort: "Ray of Sickness (level 4)",
				description: "Ranged spell attack for 5d8 Poison damage and Poisoned until my next turn ends",
				changes: "Cast as if using a level 4 spell slot. " + EFA_charms.spellChanges.changes,
			}),
		},
	},
	"charm of dhakaan": {
		name: "Charm of Dhakaan (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know the Goblin language. I can expend the Charm to cast *Staggering Smite*.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Dhakaan**. While you have this Charm, you know the Goblin language. You can expend the Charm to cast *Staggering Smite*.",
		],
		languageProfs: ["Goblin"],
		spellFirstColTitle: "Us",
		spellcastingAbility: "class", // assumption, not clear in RAW
		allowUpCasting: false,
		spellcastingBonus: [{
			name: "One-time use",
			spells: ["staggering smite"],
			selection: ["staggering smite"],
			firstCol: "checkbox",
		}],
		spellChanges: {
			"staggering smite": EFA_charms.spellChanges,
		},
	},
	"charm of khyber": {
		name: "Charm of Khyber (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I have Darkvision with a range of 120 ft. I can expend the Charm to gain Truesight with a range of 60 ft for 1 minute.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Khyber**. While you have this Charm, you have Darkvision with a range of 120 feet. You can expend the Charm to gain Truesight with a range of 60 feet for 1 minute.",
		],
		vision: [["Darkvision", 120]],
	},
	"charm of xen'drik": {
		name: "Charm of Xen'drik (Museum)",
		description: "If I spend 7 days studying a treasure in the Museum in my Bastion and then finish with a Long Rest, I gain a magical Charm that lasts for 7 days or until I use it. While I have this Charm, I know the Giant language. As a Bonus Action, I can expend the Charm to change my Strength score to 25 for 1 hour.",
		descriptionFull: [
			EFA_charms.museum,
			"**Charm of Xen'drik**. While you have this Charm, you know the Giant language. As a Bonus Action, you can expend the Charm to change your Strength score to 25 for 1 hour.",
		],
		action: [["bonus action", ""]],
		languageProfs: ["Giant"],
	},
};

// Spells
SpellsList["homunculus servant"] = {
	name: "Homunculus Servant",
	classes: ["artificer"],
	source: [["EFA", 21]],
	ritual: true,
	level: 2,
	school: "Conj",
	time: "1 h",
	range: "10 ft",
	components: "V,S,M\u0192",
	compMaterial: "A gem worth 100+ GP",
	duration: "Instantaneous",
	description: "Summon homunculus; replaces previous; ally; takes turn after me; obeys commands; see book (100gp)",
	descriptionFull: [
		"You summon a special homunculus in an unoccupied space within range. This creature uses the **Homunculus Servant** stat block. If you already have a homunculus from this spell, the homunculus is replaced by the new one. You determine the homunculus's appearance, such as a mechanical-looking bird, winged vial, or miniature animate cauldron.",
		"***Combat***. The homunculus is an ally to you and your allies. In combat, it shares your Initiative count, but it takes its turn immediately after yours. It obeys your commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
		UsingHigherLvl + "Use the spell slot's level for the spell's level in the stat block.",
	],
};
/* Summons aren't yet correctly implemented
// The creature summoned by the Homunculus Servant spell (with the values for a level 2 spell slot)
CreatureList["homunculus servant"] = {
	name: "Homunculus Servant",
	nameThis: "homunculus",
	source: [["EFA", 21]],
	size: 5,
	type: "Construct",
	alignment: "Neutral",
	ac: 13,
	hp: 15,
	hd: [2, 4],
	speed: "20 ft, Fly 30 ft",
	scores: [4, 15, 12, 10, 10, 7],
	immunities: "Poison; Exhaustion, Poisoned",
	senses: "Darkvision 60 ft",
	passivePerception: 10,
	languages: "Telepathy 1 mile (works only with its summoner)",
	challengeRating: "0",
	proficiencyBonus: 2,
	proficiencyBonusLinked: true,
	attacksAction: 1,
	addMod: [{
		type: "skill", field: "all", mod: 2,
		text: "The homunculus adds the level of the spell that summoned it (2 for a level 2 spell slot) to all its ability checks and saving throws.",
	}, {
		type: "save", field: "all", mod: 2,
		text: "The homunculus adds the level of the spell that summoned it (2 for a level 2 spell slot) to all its ability checks and saving throws.",
	}],
	attacks: [{
		name: "Force Strike",
		ability: 4, // will be overridden by useSpellMod
		damage: [1, 6, "force"],
		range: "Melee (5 ft) or 30 ft",
		description: "Damage bonus equals the spell's level",
		modifiers: ["", "2"],
		abilitytodamage: false,
		useSpellMod: "artificer",
	}],
	traits: [{
		name: "Magic Bond",
		description: "The [THIS] adds the spell's level to its ability checks and saves. At spell level 2, it has 15 HP (2 HD); each higher level gives +5 HP, +1 HD, and +1 to its checks, saves, and Force Strike damage.",
	}, {
		name: "Evasion",
		description: "When subjected to an effect that allows a Dex save for half damage, the [THIS] takes no damage on a success and half on a failure. Not while Incapacitated.",
	}],
	actions: [{
		name: "Channel Magic (Reaction)",
		description: "When its summoner casts a spell that has a range of touch while the [THIS] is within 120 ft of them, the [THIS] can deliver the spell through its touch.",
	}],
	features: [{
		name: "Summoner",
		description: "The [THIS] is an ally to its summoner and their allies. In combat, it shares its summoner's Initiative count, but takes its turn immediately after theirs. It obeys its summoner's commands (no action required by them). If they don't issue any, it takes the Dodge action and uses its movement to avoid danger.",
	}],
};
*/

// Magic Items
MagicItemsList["boots of the winding path"] = {
	name: "Boots of the Winding Path",
	source: [["EFA", 112]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	attunement: true,
	description: "While wearing these boots, I can take a Bonus Action to teleport up to 15 ft to an unoccupied space I can see. I must have occupied that space at some point during the current turn.",
	descriptionFull: "While wearing these boots, you can take a Bonus Action to teleport up to 15 feet to an unoccupied space you can see. You must have occupied that space at some point during the current turn.",
	action: [["bonus action", ""]],
};
MagicItemsList["dazzling weapon"] = {
	name: "Dazzling Weapon",
	nameTest: /dazzling.+(weapon|\uFEFF)/i,
	source: [["EFA", 112]],
	type: "Weapon (Any Simple or Martial)",
	rarity: "Rare",
	attunement: true,
	description: "This +1 weapon has 4 charges and regains 1d4 at dawn. As a Reaction after I'm hit by an attack roll, I can expend 1 charge to have the attacker make a DC 15 Con save or be Blinded until its next turn ends. As a Bonus Action, I can start or stop the weapon shedding 30-ft radius Bright Light and 30 ft additional Dim Light.",
	descriptionFull: [
		"This magic weapon grants a +1 bonus to attack and damage rolls made with it. While holding it, you can take a Bonus Action to cause it to shed Bright Light in a 30-foot radius and Dim Light for an additional 30 feet. You can extinguish the light as a Bonus Action.",
		"The weapon has 4 charges. You can take a Reaction immediately after being hit by an attack roll to expend 1 of the weapon's charges and force the attacker to make a DC 15 Constitution saving throw. On a failed save, the attacker has the Blinded condition until the end of its next turn. The weapon regains 1d4 expended charges daily at dawn.",
	],
	usages: 4,
	recovery: "Dawn",
	additional: "regains 1d4",
	action: [["bonus action", " (start/stop light)"], ["reaction", ""]],
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Dazzling", "\uFEFF"],
		itemName1stPage: ["suffix", "Dazzling"],
		descriptionChange: false,
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isSimpleOrMartial;
		},
	},
	calcChanges: {
		atkCalc: [
			function (fields, v, output) {
				if (v.isSimpleOrMartial && /dazzling/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				}
			},
			'If I include the words "Dazzling" in the name of a Simple or Martial weapon, it will be treated as a Dazzling Weapon magic item. It adds +1 to hit and damage.',
		],
	},
};
MagicItemsList["helm of awareness"] = {
	name: "Helm of Awareness",
	source: [["EFA", 112]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	description: "While wearing this helmet, I have Advantage on Initiative rolls.",
	descriptionFull: "While wearing this helmet, you have Advantage on Initiative rolls.",
	advantages: [["Initiative", true]],
};
MagicItemsList["manifold tool"] = {
	name: "Manifold Tool",
	source: [["EFA", 112]],
	type: "Wondrous Item",
	rarity: "Common",
	attunement: true,
	description: "This tool takes the form of a wrench, a screwdriver, or another basic tool. As a Magic action, I can touch the item and transform it into a type of Artisan's Tools of my choice. Whatever form the tool takes, I have proficiency with it when I use it.",
	descriptionFull: "This tool takes the form of a wrench, a screwdriver, or another basic tool. As a Magic action, you can touch the item and transform it into a type of Artisan's Tools of your choice. Whatever form the tool takes, you have proficiency with it when you use it.",
	action: [["action", ""]],
};
MagicItemsList["mind sharpener"] = {
	name: "Mind Sharpener",
	source: [["EFA", 112]],
	type: "Ring",
	rarity: "Uncommon",
	attunement: true,
	description: "The item has 4 charges. When I fail a Constitution saving throw to maintain Concentration, I can take a Reaction and expend 1 of the item's charges to succeed instead. The item regains 1d4 expended charges daily at dawn.",
	descriptionFull: "The item has 4 charges. When you fail a Constitution saving throw to maintain Concentration, you can take a Reaction and expend 1 of the item's charges to succeed instead. The item regains 1d4 expended charges daily at dawn.",
	usages: 4,
	recovery: "Dawn",
	additional: "regains 1d4",
	action: [["reaction", ""]],
};
MagicItemsList["repeating shot"] = {
	name: "Repeating Shot",
	source: [["EFA", 112]],
	type: "Weapon (Any Simple or Martial with the Ammunition Property)",
	rarity: "Uncommon",
	attunement: true,
	description: "I have a +1 bonus to hit and damage on ranged attacks made with this magic weapon. The weapon ignores the Loading property. When I make a ranged attack with the weapon but don't provide it with ammunition, it creates a piece of magic ammunition that vanishes right after it hits or misses.",
	descriptionFull: [
		"This magic weapon grants a +1 bonus to attack and damage rolls made with it when it's used to make a ranged attack, and it ignores the Loading property if it has that property.",
		"If the weapon lacks ammunition, it produces its own, automatically creating one piece of magic ammunition when the wielder makes a ranged attack roll with it. The ammunition created by the weapon vanishes the instant after it hits or misses a target.",
	],
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: "suffix",
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isSimpleOrMartial || !(inObj.ammo || /ammunition/i.test(inObj.description));
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isSimpleOrMartial && (v.theWea.ammo || /ammunition/i.test(fields.Description)) && /^(?=.*repeating)(?=.*shot).*$/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					fields.Description = fields.Description.replace(/^loading[;,] ?|[;,] ?loading/i, "");
					fields.Description += (fields.Description ? "; " : "") + "Makes own ammunition";
				}
			},
			'If I include the words "Repeating Shot" in the name of a Simple or Martial weapon with the Ammunition property, it will be treated as a Repeating Shot magic weapon. It adds +1 to hit and damage when used for a ranged attack, ignores the Loading property, and creates its own ammunition.',
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isSimpleOrMartial && v.isRangedWeapon && (v.theWea.ammo || /ammunition/i.test(fields.Description)) && /^(?=.*repeating)(?=.*shot).*$/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				}
			}, "",
		],
	},
};
MagicItemsList["repulsion shield"] = {
	name: "Repulsion Shield",
	source: [["EFA", 112]],
	type: "Shield",
	rarity: "Uncommon",
	description: "While wielding this shield, I have a +1 bonus to AC. The shield has 4 charges and regains 1d4 expended charges daily at dawn. As a Reaction when a Large or smaller creature within 5 ft hits me with a melee attack roll, I can expend 1 charge to push the attacker up to 15 ft straight away from me.",
	descriptionFull: [
		"You gain a +1 bonus to Armor Class while wielding this shield.",
		"The shield has 4 charges. While holding it, when a Large or smaller creature within 5 feet of you hits you with a melee attack roll, you can take a Reaction to expend 1 of the shield's charges and push the attacker up to 15 feet straight away. The shield regains 1d4 expended charges daily at dawn.",
	],
	weight: 6,
	usages: 4,
	recovery: "Dawn",
	additional: "regains 1d4",
	action: [["reaction", ""]],
	shieldAdd: ["Repulsion Shield", 3, 6],
};
MagicItemsList["returning weapon"] = {
	name: "Returning Weapon",
	nameTest: /returning.+(weapon|\uFEFF)/i,
	source: [["EFA", 112]],
	type: "Weapon (Any Simple or Martial with the Thrown Property)",
	rarity: "Uncommon",
	description: "This magic weapon grants a +1 bonus to attack and damage rolls made with it, and it returns to my hand immediately after I use it to make a ranged attack roll.",
	descriptionFull: "This magic weapon grants a +1 bonus to attack and damage rolls made with it, and it returns to your hand immediately after you use it to make a ranged attack roll.",
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: ["between", "Returning", "\uFEFF"],
		itemName1stPage: ["suffix", "Returning"],
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj, v) {
			return !v.isSimpleOrMartial || !/thrown/i.test(inObj.description);
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isSimpleOrMartial && /thrown/i.test(fields.Description) && /returning/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					fields.Description += (fields.Description ? "; " : "") + "Returns after ranged attack";
				}
			},
			'If I include the words "Returning" in the name of a Simple or Martial weapon with the Thrown property, it will be treated as a Returning Weapon magic item. It adds +1 to hit and damage, and it returns to my hand right after I make a ranged attack roll with it.',
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isSimpleOrMartial && /thrown/i.test(fields.Description) && /returning/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				}
			}, "",
		],
	},
};
MagicItemsList["spell-refueling ring"] = {
	name: "Spell-Refueling Ring",
	source: [["EFA", 112]],
	type: "Ring",
	rarity: "Uncommon",
	attunement: true,
	prerequisite: "Requires Attunement by a Spellcaster",
	prereqeval: function (v) { return v.isSpellcaster; },
	description: "While wearing this ring, I can recover one expended spell slot as a Bonus Action. The recovered slot can be of level 3 or lower. Once used, the ring can't be used again until the next dawn.",
	descriptionFull: "While wearing this ring, you can recover one expended spell slot as a Bonus Action. The recovered slot can be of level 3 or lower. Once used, the ring can't be used again until the next dawn.",
	usages: 1,
	recovery: "Dawn",
	action: [["bonus action", ""]],
};
