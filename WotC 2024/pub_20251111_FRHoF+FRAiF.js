var iFileName = "pub_20251111_FRHoF+FRAiF.js";
RequiredSheetVersion("24.2.1");
// This file adds material from Forgotten Realms: Heroes of Faerûn and Forgotten Realms: Adventures in Faerûn to MPMB's Character Record Sheet for 5.5e

// Define the source, Forgotten Realms: Heroes of Faerûn
SourceList["FRHoF"] = {
	name: "Forgotten Realms: Heroes of Faer\xFBn",
	abbreviation: "FRHoF",
	group: "Campaign Sourcebooks",
	campaignSetting: "Forgotten Realms",
	date: "2025/11/11",
};

var FRHoF_functions = {
	// The `calculate` of the choices of a feat whose text uses the ability score increased by the feat:
	// fills in its abbreviation for "ABI", the DC 8 + that modifier + Prof Bonus, and that modifier after "2d6"
	abilityCalculate: function (sAbi) {
		return 'var abi = "' + sAbi + '"; var mod = Number(What(abi + " Mod")); var dc = 8 + mod + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABI/g, abi).replace(/DC \\d+/, "DC " + dc).replace(/2d6([+-]\\d+)?/, "2d6" + (mod > 0 ? "+" + mod : mod === 0 ? "" : mod));';
	},
	// Change the description array of a class feature to change to the shorter later version at another level
	changeDescriptionArray: function (newLvl, oFeature, shortDesc) {
		var obj = newObj(oFeature);
		var longDesc = obj.description[0];
		var shortDesc = obj.description[obj.description.length - 1];
		obj.description = levels.map(function (n) {
			return n < newLvl ? longDesc : shortDesc;
		});
		return obj;
	},
};

// Subclasses
AddSubClass("bard", "moon", {
	regExpSearch: /^(?=.*(college|bard|minstrel|troubadour|jongleur))(?=.*\bmoon\b).*$/i,
	subname: "College of the Moon",
	subnameShort: "Moon",
	source: [["FRHoF", 16]],
	features: {
		"subclassfeature3": { // includes Eventide's Splendor
			name: "Moon's Inspiration: Inspired Eclipse",
			source: [["FRHoF", 17]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = ["When I take a Bonus Action to give a Bardic Inspiration Die, I can also turn Invisible and teleport up to 30 ft to an unoccupied space I can see. This invisibility lasts until the start of my next turn or until I make an attack roll, deal damage, or cast a spell."];
				if (n >= 14) txt.push("***Shadow of the New Moon***. The creature that got the die can also turn Invisible until the start of its next turn and use its Reaction to teleport up to 30 ft to a" + (typePF ? "n unoccupied" : "") + " space it can see.");
				return desc(txt);
			}),
			descriptionFull: [
				"The primal and ever-changing power of the moon flows through you, granting you the following benefits.",
				"***Inspired Eclipse***. When you take a Bonus Action to give a creature a Bardic Inspiration die, you can have the Invisible condition and teleport up to 30 feet to an unoccupied space you can see as part of that Bonus Action. This invisibility lasts until the start of your next turn and ends early immediately after you make an attack roll, deal damage, or cast a spell.",
			],
		},
		"subclassfeature3.1": { // includes Eventide's Splendor
			name: "Moon's Inspiration: Lunar Vitality",
			source: [["FRHoF", 17]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = [
					"Once per turn when I restore Hit Points to a creature with a spell, I can" + (n < 14 ? "" : " roll 1d6 or") + " expend a use of Bardic Inspiration to add the die to the amount of Hit Points restored.",
					"The creature's Speed also increases by 10 ft until the end of its next turn.",
				];
				if (n >= 14) txt.push("***Vibrance of the Full Moon***. I can roll 1d6 instead of expending a Bardic Inspiration die.")
				return desc(txt);
			}),
			additional: levels.map(function (n) {
				return n < 3 ? "" : n < 14 ? "1 Bardic Inspiration" : typePF ? "1 BID or 1d6" : "1 Bardic Inspiration or 1d6";
			}),
			descriptionFull: "***Lunar Vitality***. Once per turn when you restore Hit Points to a creature with a spell, you can expend a Bardic Inspiration die and increase the amount of Hit Points restored by a number equal to a roll of the Bardic Inspiration die. The creature's Speed also increases by 10 feet until the end of its next turn.",
		},
		"subclassfeature3.2": function () {
			var obj = {
				name: "Primal Lore",
				source: [["FRHoF", 17]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc('I learn Druidic, proficiency in Animal Handling, Insight, Medicine, Nature, Perception, or Survival (use "Choose Feature" button to select), and a Druid cantrip that counts as a Bard spell. I can replace the cantrip with another Druid cantrip whenever I gain a Bard level.'),
				descriptionFull: [
					"You learn Druidic and one cantrip from the Druid spell list. It counts as a Bard spell for you but doesn't count against the number of cantrips you know. Whenever you gain a Bard level, you can replace this cantrip with another cantrip of your choice from the Druid spell list.",
					"Additionally, choose one of the following skills: Animal Handling, Insight, Medicine, Nature, Perception, or Survival. You have proficiency in that skill.",
				],
				languageProfs: ["Druidic"],
				spellcastingBonus: [{
					name: "Primal Lore",
					"class": "druid",
					level: [0, 0],
				}],
				choices: ["Animal Handling", "Insight", "Medicine", "Nature", "Perception", "Survival"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Primal Lore: " + choice,
					description: desc("I learn Druidic, proficiency in " + choice + ", and a Druid cantrip that counts as a Bard spell. I can replace the cantrip with another Druid cantrip whenever I gain a Bard level."),
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature6": {
			name: "Blessing of Moonlight",
			source: [["FRHoF", 17]],
			minlevel: 6,
			description: desc("I always have *Moonbeam* prepared. Once per Long Rest when I cast it, I can make myself glow. While glowing, I shed 5 ft Dim Light and whenever a creature fails its save against that *Moonbeam*, another creature of my choice I can see within 60 ft regains 2d4 HP."),
			descriptionFull: [
				"You always have the *Moonbeam* spell prepared.",
				"When you cast *Moonbeam*, you can modify the spell so that you glow faintly while the spell is active. While glowing, you shed Dim Light out to 5 feet, and whenever a creature fails its saving throw against the effects of this *Moonbeam*, another creature of your choice that you can see within 60 feet of yourself regains 2d4 Hit Points.",
				"Once you use this feature to modify a casting of *Moonbeam*, you can't use it again until you finish a Long Rest.",
			],
			usages: 1,
			recovery: "Long Rest",
			spellcastingBonus: [{
				name: "Blessing of Moonlight",
				spells: ["moonbeam"],
				selection: ["moonbeam"],
				firstCol: "markedbox",
			}],
		},
		"subclassfeature14": {
			name: "Eventide's Splendor",
			source: [["FRHoF", 17]],
			minlevel: 14,
			description: " [improves Moon's Inspiration]",
			descriptionFull: [
				"You become suffused with the might of the moon, improving your Moon's Inspiration in the following ways.",
				"***Shadow of the New Moon***. When you use Inspired Eclipse, the creature who received the Bardic Inspiration die can also have the Invisible condition and immediately take a Reaction to teleport up to 30 feet to an unoccupied space it can see. The creature remains Invisible until the start of its next turn.",
				"***Vibrance of the Full Moon***. When you use Lunar Vitality, you can roll 1d6 and use the number rolled in place of expending a Bardic Inspiration die.",
			],
		},
	},
}, true);
AddSubClass("cleric", "knowledge", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte|domain))(?=.*knowledge).*$/i,
	subname: "Knowledge Domain",
	subnameShort: "Knowledge",
	source: [["FRHoF", 18]],
	features: {
		"subclassfeature3": {
			name: "Blessings of Knowledge",
			source: [["FRHoF", 18]],
			minlevel: 3,
			description: desc("I gain proficiency with one type of Artisan's Tools and in two of these skills: Arcana, History, Nature, or Religion. I have Expertise in those two skills."),
			descriptionFull: "You gain proficiency with one type of Artisan's Tools of your choice and in two of the following skills of your choice: Arcana, History, Nature, or Religion. You have Expertise in those two skills.",
			toolProfs: [["Artisan's Tools", 1]],
			spellcastingExtra: ["command", "comprehend languages", "detect magic", "detect thoughts", "identify", "mind spike", "dispel magic", "nondetection", "tongues", "arcane eye", "banishment", "confusion", "legend lore", "scrying", "synaptic static"],
			extraname: "Blessing of Knowledge",
			extratimes: 2,
			extrachoices: ["Arcana Proficiency and Expertise", "History Proficiency and Expertise", "Nature Proficiency and Expertise", "Religion Proficiency and Expertise"],
			"arcana proficiency and expertise": {
				name: "Arcana Proficiency and Expertise",
				skills: [["Arcana", "full"]],
			},
			"history proficiency and expertise": {
				name: "History Proficiency and Expertise",
				skills: [["History", "full"]],
			},
			"nature proficiency and expertise": {
				name: "Nature Proficiency and Expertise",
				skills: [["Nature", "full"]],
			},
			"religion proficiency and expertise": {
				name: "Religion Proficiency and Expertise",
				skills: [["Religion", "full"]],
			},
		},
		/* Not needed, as its spells are added with spellcastingExtra to Blessings of Knowledge
		"subclassfeature3.1": {
			name: "Knowledge Domain Spells",
			source: [["FRHoF", 18]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Cleric level specified in the Knowledge Domain Spells table, you thereafter always have the listed spells prepared.",
				[
					["Cleric Level", "Spells"],
					["3", "*Command*, *Comprehend Languages*\xB9, *Detect Magic*\xB9, *Detect Thoughts*\xB9, *Identify*\xB9, *Mind Spike*\xB9"],
					["5", "*Dispel Magic*, *Nondetection*, *Tongues*\xB9"],
					["7", "*Arcane Eye*\xB9, *Banishment*, *Confusion*"],
					["9", "*Legend Lore*\xB9, *Scrying*\xB9, *Synaptic Static*"],
				],
				"\xB9 Spell of the Divination school",
			],
		},
		*/
		"subclassfeature3.2": {
			name: "Mind Magic",
			source: [["FRHoF", 18]],
			minlevel: 3,
			description: desc("As a Magic action, I can expend 1 Channel Divinity to cast one of my prepared Divination domain spells without expending a spell slot or needing Material components."),
			descriptionFull: "As a Magic action, you can expend one use of your Channel Divinity to manifest your magical knowledge. Choose one spell from the Divination school on the Knowledge Domain Spells table that you have prepared. As part of that action, you cast that spell without expending a spell slot or needing Material components.",
			additional: "1 Channel Divinity",
			action: [["action", " (Channel Divinity)"]],
			spellcastingBonus: [{
				name: "Mind Magic",
				spells: ["comprehend languages", "detect magic", "detect thoughts", "identify", "mind spike"],
				selection: ["comprehend languages", "detect magic", "detect thoughts", "identify", "mind spike"],
				times: 5,
				firstCol: "CD",
			}, {
				name: "Mind Magic (level 5)",
				spells: ["tongues"],
				selection: ["tongues"],
				times: [0, 0, 0, 0, 1],
				firstCol: "CD",
			}, {
				name: "Mind Magic (level 7)",
				spells: ["arcane eye"],
				selection: ["arcane eye"],
				times: [0, 0, 0, 0, 0, 0, 1],
				firstCol: "CD",
			}, {
				name: "Mind Magic (level 9)",
				spells: ["legend lore", "scrying"],
				selection: ["legend lore", "scrying"],
				times: [0, 0, 0, 0, 0, 0, 0, 0, 2],
				firstCol: "CD",
			}],
			calcChanges: {
				spellAdd: [
					function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
						if (isBonusSpell && spName === "cleric" && spellObj.school === "Div" && spellObj.firstCol === "CD" && CurrentSpells.cleric && CurrentSpells.cleric.extra && CurrentSpells.cleric.extra.indexOf(spellKey) !== -1) {
							spellObj.description = "1 Channel Divinity to cast";
							if (spellObj.time !== "Act") {
								spellObj.description += " as Magic action";
								spellObj.time = "Act";
								spellObj.timeFull = "";
							};
							spellObj.description += " without spell slot";
							if (spellObj.components.indexOf("M") !== -1) {
								spellObj.description += " or material components";
								spellObj.compMaterial = "";
								spellObj.components = spellObj.components.replace(/,?M[\u0192\u2020]?/, "").replace(/^,/, "");
							}
							spellObj.ritual = false;
							return true;
						}
					},
					"I can expend 1 Channel Divinity to cast a spell from my Knowledge Domain Spells table as a Magic action without expending a spell slot or needing Material components.",
				],
			},
			spellChanges: {
				"detect thoughts": { // So its dependencies aren't listed twice right after each other
					dependencies: false,
					affectsDuplicates: "firstonly",
				},
			},
		},
		"subclassfeature6": {
			name: "Unfettered Mind",
			source: [["FRHoF", 18]],
			minlevel: 6,
			description: desc("I have telepathy out to 60 ft and can contact up to my Wisdom modifier (min 1) creatures with it at once. I gain proficiency in Intelligence saves, or in another save if I already have it."),
			descriptionFull: [
				"You gain telepathy out to 60 feet. When you use this telepathy, you can simultaneously contact a number of creatures equal to your Wisdom modifier (minimum of one).",
				"Additionally, you gain proficiency in Intelligence saving throws. If you already have this proficiency, you instead gain saving throw proficiency with one ability in which you lack it.",
			],
			vision: [["Telepathy", 60]],
			saves: ["Int"],
		},
		"subclassfeature17": {
			name: "Divine Foreknowledge",
			source: [["FRHoF", 19]],
			minlevel: 17,
			description: desc([
				"As a Bonus Action, I can gain Advantage on D20 Tests for 1 hour.",
				"I can expend a level 6+ spell slot (SS 6+) to restore my use of this feature.",
			]),
			descriptionFull: "As a Bonus Action, you magically expand your mind to the future. For 1 hour, you have Advantage on D20 Tests. Once you use this feature, you can't use it again until you finish a Long Rest. You can also restore your use of this feature by expending a level 6+ spell slot (no action required).",
			usages: 1,
			recovery: "Long Rest",
			altResource: "SS 6+",
			action: [["bonus action", ""]],
		},
	},
}, true);
AddSubClass("fighter", "banneret", {
	regExpSearch: /^(((?=.*purple)(?=.*dragon)(?=.*knight))|(?=.*banneret)).*$/i,
	subname: "Banneret",
	source: [["FRHoF", 19]],
	fullname: "Banneret",
	features: {
		"subclassfeature3": function () {
			var txt = [
				"***Comprehension***. I can cast *Comprehend Languages*, but only as a Ritual, using Charisma.",
				"***Polyglot***. I learn one language. When I finish a Long Rest, I can replace it with another language I have heard, seen signed, or read in the past 24 hours.",
				'***Well Spoken***. I gain proficiency in Insight, Intimidation, Persuasion, or Performance (use "Choose Feature" button to select).',
			];
			var txtD = desc(txt);
			var obj = {
				name: "Knightly Envoy",
				source: [["FRHoF", 19]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + txtD,
				descriptionFull: [
					"You know how to conduct yourself with grace as a noble ambassador. You gain the following benefits.",
					"***Comprehension***. You can cast the *Comprehend Languages* spell but only as a Ritual. Charisma is your spellcasting ability for it.",
					"***Polyglot***. You learn one language from the language tables in the Player's Handbook or chapter 2 of this book. When you finish a Long Rest, you can replace a language learned from this benefit with another language you have heard, seen signed, or read in the past 24 hours.",
					"***Well Spoken***. You gain proficiency in one of the following skills of your choice: Insight, Intimidation, Persuasion, or Performance.",
				],
				languageProfs: [1],
				spellcastingBonus: [{
					name: "Knightly Envoy",
					spells: ["comprehend languages"],
					selection: ["comprehend languages"],
					firstCol: SpellRitualTag,
					spellcastingAbility: 6,
				}],
				spellChanges: {
					"comprehend languages": {
						time: "10 min",
						timeFull: "Only cast as a Ritual",
						changes: "Using my Knightly Envoy feature, I can cast *Comprehend Languages*, but only as a Ritual.",
					},
				},
				choices: ["Insight", "Intimidation", "Persuasion", "Performance"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Knightly Envoy: " + choice,
					description: txtD.replace(txt[2], "***Well Spoken***. I gain proficiency in " + choice + "."),
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature3.1": { // includes Team Tactics and the Bolstered Rally of Inspiring Commander
			name: "Group Recovery",
			source: [["FRHoF", 19]],
			minlevel: 3,
			description: levels.map(function (n) {
				var aura = n < 18 ? 30 : 60;
				var txt = [
					"When I use Second Wind to regain HP, I can have up to my Charisma modifier allies (min 1) within a " + aura + "-ft Emanation originating from myself each regain 1d4 + " + n + " HP (Fighter level).",
				];
				if (n >= 7) txt.push("They also have Advantage on D20 Tests until the start of my next turn.");
				return desc(txt);
			}),
			descriptionFull: "When you use your Second Wind to regain Hit Points, you can choose a number of allies within a 30-foot Emanation originating from yourself, up to a number of allies equal to your Charisma modifier (minimum of one). Each of those allies regains Hit Points equal to 1d4 plus your Fighter level. Once you use this ability, you can't use it again until you finish a Short or Long Rest.",
			additional: levels.map(function (n) {
				return n < 3 ? "" : (n < 18 ? 30 : 60) + " ft, 1d4+" + n + " HP";
			}),
			usages: 1,
			recovery: "Short Rest",
		},
		"subclassfeature7": {
			name: "Team Tactics",
			source: [["FRHoF", 19]],
			minlevel: 7,
			description: " [improves Group Recovery: Adv till SoT]",
			descriptionFull: "When you use Group Recovery, each chosen ally has Advantage on D20 Tests until the start of your next turn.",
		},
		"subclassfeature10": { // includes the Bolstered Rally of Inspiring Commander
			name: "Rallying Surge",
			source: [["FRHoF", 19]],
			minlevel: 10,
			description: levels.map(function (n) {
				var aura = n < 18 ? 30 : 60;
				return desc([
					"When I use Action Surge, up to my Charisma modifier allies (min 1) within a " + aura + "-ft Emanation originating from myself can use their Reaction to do one of the following.",
					" \u2022 ***Attack***. The ally makes one attack with a weapon or an Unarmed Strike.",
					" \u2022 ***Move***. The ally moves up to half its Speed without provoking an Opportunity Attack.",
				]);
			}),
			additional: levels.map(function (n) {
				return n < 10 ? "" : "with Action Surge, allies in " + (n < 18 ? 30 : 60) + " ft";
			}),
			descriptionFull: [
				"When you use your Action Surge, you can choose allies within a 30-foot Emanation originating from yourself, up to a number of allies equal to your Charisma modifier (minimum of one). Each of those allies can immediately take a Reaction to use one of the following options.",
				"***Attack***. The ally makes one attack with a weapon or an Unarmed Strike.",
				"***Move***. The ally moves up to half its Speed without provoking an Opportunity Attack.",
			],
		},
		"subclassfeature15": {
			name: "Shared Resilience",
			source: [["FRHoF", 20]],
			minlevel: 15,
			description: levels.map(function (n) {
				return desc("As a Reaction when an ally I" + (typePF ? " can" : "") + " see within 60 ft fails a " + (typePF ? "saving throw" : "save") + ", I can expend a use of Indomitable to have it reroll the save with a +" + n + " bonus (Fighter level). It must use the new roll.");
			}),
			descriptionFull: "When an ally you can see within 60 feet of yourself fails a saving throw, you can take a Reaction to expend a use of your Indomitable feature. The ally can immediately reroll the saving throw with a bonus equal to your Fighter level; the ally must use the new roll.",
			additional: "1 Indomitable",
			action: [["reaction", " (1 Indomitable)"]],
		},
		"subclassfeature18": {
			name: "Inspiring Commander",
			source: [["FRHoF", 20]],
			minlevel: 18,
			description: desc([
				"***Bolstered Rally***. Both Group Recovery and Rallying Surge are now a 60-ft Emanation.",
				"***Unshakable Bravery***. I have Immunity to the Charmed and Frightened conditions.",
			]),
			descriptionFull: [
				"You gain the following benefits.",
				"***Bolstered Rally***. The area of effect for both Group Recovery and Rallying Surge is now a 60-foot Emanation.",
				"***Unshakable Bravery***. You have Immunity to the Charmed and Frightened conditions.",
			],
			savetxt: { immune: ["Charmed", "Frightened"] },
		},
	},
}, true);
AddSubClass("paladin", "noble genies", {
	regExpSearch: /^(?=.*noble)(?=.*genies?).*$/i,
	subname: "Oath of the Noble Genies",
	subnameShort: "Noble Genies",
	source: [["FRHoF", 20]],
	features: {
		"subclassfeature3": {
			name: "Elemental Smite",
			source: [["FRHoF", 20]],
			minlevel: 3,
			description: desc([
				"Immediately after casting *Divine Smite*, I can " + (typePF ? "expend" : "use") + " 1 Channel Divinity to do one effect below.",
				" \u2022 ***Dao's Crush***. The target is Grappled and Restrained while Grappled (spell" + (typePF ? " save" : "") + " DC to escape).",
				" \u2022 ***Djinni's Escape***. I teleport 30 ft to an empty space I can see and until my next turn ends, I get Bludgeoning, Piercing," + (typePF ? " and" : "") + " Slashing Resistance; and Grappled, Prone," + (typePF ? " and" : "") + " Restrained Immunity.",
				" \u2022 ***Efreeti's Fury***. T" + (typePF ? "he t" : "") + "arget and another creature I see within 30 ft each take 2d4 Fire damage.",
				" \u2022 ***Marid's Surge***. The target and creatures of my choice in a 10-ft Emanation from me must make a Strength save or are pushed 15 ft straight away from me and knocked Prone.",
			]),
			descriptionFull: [
				"Immediately after you cast *Divine Smite*, you can expend one use of your Channel Divinity and invoke one of the following effects.",
				"***Dao's Crush***. Earth rises up around the target of your *Divine Smite*. The target has the Grappled condition (escape DC equal to your spell save DC). While Grappled, the target has the Restrained condition.",
				"***Djinni's Escape***. You teleport to an unoccupied space you can see within 30 feet of yourself and take on a semi-incorporeal form, which lasts until the end of your next turn. While in this form, you have Resistance to Bludgeoning, Piercing, and Slashing damage, and you have Immunity to the Grappled, Prone, and Restrained conditions.",
				"***Efreeti's Fury***. The target of your *Divine Smite* takes an extra 2d4 Fire damage, and fire jumps from the target to another creature you can see within 30 feet of yourself. The second creature also takes 2d4 Fire damage.",
				"***Marid's Surge***. The target of your *Divine Smite* and each creature of your choice in a 10-foot Emanation originating from you make a Strength saving throw against your spell save DC. On a failed save, a creature is pushed 15 feet straight away from you and has the Prone condition.",
			],
			additional: "1 Channel Divinity",
			toNotesPage: [
				{
					name: "Tenets of the Oath of the Noble Genies",
					origin: "",
					note: [
						"Paladins sworn to the Oath of the Noble Genies revere the forces of the Elemental Planes with the following tenets.",
						" \u2022 Sow the seeds of creation amid the ashes of destruction.",
						" \u2022 Lead with splendor and grace.",
						" \u2022 Respect the elements, and fear their wrath.",
					],
				},
				GenericClassFeatures["paladin's oath"].toNotesPage,
			],
			spellcastingExtra: ["chromatic orb", "elementalism", "thunderous smite", "mirror image", "phantasmal force", "fly", "gaseous form", "conjure minor elementals", "summon elemental", "banishing smite", "contact other plane"],
		},
		/* Not needed, as its spells are added with spellcastingExtra to Elemental Smite
		"subclassfeature3.1": {
			name: "Genie Spells",
			source: [["FRHoF", 21]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Paladin level specified in the Genie Spells table, you thereafter always have the listed spells prepared.",
				[
					["Paladin Level", "Spells"],
					["3", "*Chromatic Orb*, *Elementalism*, *Thunderous Smite*"],
					["5", "*Mirror Image*, *Phantasmal Force*"],
					["9", "*Fly*, *Gaseous Form*"],
					["13", "*Conjure Minor Elementals*, *Summon Elemental*"],
					["17", "*Banishing Smite*, *Contact Other Plane*"],
				],
			],
		},
		*/
		"subclassfeature3.2": function () {
			var txt = "While not wearing armor, my AC is 10 + Dexterity modifier + Charisma modifier + Shield.";
			var txtD = desc(txt);
			var obj = {
				name: "Genie's Splendor",
				source: [["FRHoF", 21]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc([
					txt,
					'I gain proficiency in Acrobatics, Intimidation, Performance, or Persuasion (use "Choose Feature" button to select).',
				]),
				descriptionFull: [
					"When you aren't wearing any armor, your base Armor Class equals 10 plus your Dexterity and Charisma modifiers. You can use a Shield and still gain this benefit.",
					"You also gain proficiency in one of the following skills of your choice: Acrobatics, Intimidation, Performance, or Persuasion.",
				],
				armorOptions: [{
					regExpSearch: /^(?=.*genie)(?=.*splendor).*$/i,
					name: "Genie's Splendor",
					source: [["FRHoF", 21]],
					ac: "10+Cha",
					affectsWildShape: true,
					selectNow: true,
				}],
				choices: ["Acrobatics", "Intimidation", "Performance", "Persuasion"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Genie's Splendor: " + choice,
					description: " [" + choice + " proficiency]" + txtD,
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature7": {
			name: "Aura of Elemental Shielding",
			source: [["FRHoF", 21]],
			minlevel: 7,
			description: levels.map(function (n) {
				if (n < 14) {
					return desc("My Aura of Protection also grants Resistance to Acid, Cold, Fire, Lightning, or Thunder damage (my choice). At the start of each of my turns, I can change the damage type.");
				} else {
					return " [change at start of my turn]" + desc("Aura of Protection also gives Acid, Cold, Fire, Lightning, or Thunder Resistance (my choice).");
				}
			}),
			descriptionFull: [
				"Choose one of the following damage types: Acid, Cold, Fire, Lightning, or Thunder. You and your allies have Resistance to that damage type while in your Aura of Protection.",
				"At the start of each of your turns, you can change the damage type affected by this feature to one of the other listed options (no action required).",
			],
		},
		// Make some Paladin base features go shorter earlier as room is already needed from level 14 onwards
		"paladin's smite": FRHoF_functions.changeDescriptionArray(18, ClassList.paladin.features["paladin's smite"]),
		"faithful steed": FRHoF_functions.changeDescriptionArray(14, ClassList.paladin.features["faithful steed"]),
		"aura of protection": FRHoF_functions.changeDescriptionArray(15, ClassList.paladin.features["aura of protection"]),
		"aura of courage": FRHoF_functions.changeDescriptionArray(15, ClassList.paladin.features["aura of courage"]),
		"restoring touch": FRHoF_functions.changeDescriptionArray(15, ClassList.paladin.features["restoring touch"]),
		"subclassfeature15": {
			name: "Elemental Rebuke",
			source: [["FRHoF", 21]],
			minlevel: 15,
			description: desc("As a Reaction when hit by an attack, I can halve the damage and deal the attacker 2d10 + Cha mod Acid, Cold, Fire, Lightning, or Thunder damage (my pick)," + (typePF ? " it can" : "") + " Dex save for half " + (typePF ? "damage." : "dmg.")),
			descriptionFull: [
				"When you are hit by an attack roll, you can take a Reaction to halve the attack's damage against yourself (round down) and force the attacker to make a Dexterity saving throw against your spell save DC. On a failed save, the attacker takes damage equal to 2d10 plus your Charisma modifier of one of the following types (your choice): Acid, Cold, Fire, Lightning, or Thunder. On a successful save, the attacker takes half as much damage.",
				"You can use this feature a number of times equal to your Charisma modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "Long Rest",
			action: [["reaction", ""]],
		},
		"subclassfeature20": {
			name: "Noble Scion",
			source: [["FRHoF", 21]],
			minlevel: 20,
			description: " [see third page]",
			descriptionFull: [
				"As a Bonus Action, you gain the benefits below for 10 minutes or until you end them (no action required). Once you use this feature, you can't use it again until you finish a Long Rest. You can also restore your use of it by expending a level 5 spell slot (no action required).",
				"***Flight***. You have a Fly Speed of 60 feet and can hover.",
				"***Minor Wish***. When you or an ally in your Aura of Protection fails a D20 Test, you can take a Reaction to make the D20 Test succeed instead.",
			],
			action: [["bonus action", " (activate)"], ["reaction", " (Minor Wish)"]],
			"noble scion rules": {
				name: "Noble Scion",
				extraname: "Noble Genies 20",
				source: [["FRHoF", 21]],
				description: desc([
					"As a Bonus Action, I can gain the following benefits for 10 minutes.",
					" \u2022 ***Flight***. I have a Fly Speed of 60 ft and can hover.",
					" \u2022 ***Minor Wish***. As a Reaction when I or an ally in my Aura of Protection fails a D20 Test, I can make the D20 Test succeed instead.",
					"I can end it for free. I can expend a level 5 spell slot (SS 5) to restore use of this feature.",
				]),
				usages: 1,
				recovery: "Long Rest",
				altResource: "SS 5",
			},
			autoSelectExtrachoices: [{ extrachoice: "noble scion rules" }],
		},
	},
}, true);
AddSubClass("ranger", "winter walker", {
	regExpSearch: /^(?=.*winter)(?=.*walker).*$/i,
	subname: "Winter Walker",
	source: [["FRHoF", 21]],
	fullname: "Winter Walker",
	features: {
		"subclassfeature3": {
			name: "Frigid Explorer",
			source: [["FRHoF", 21]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"***Polar Strikes***. My weapon attacks can deal +1d" + (n < 11 ? 4 : 6) + " Cold damage when I hit a creature, but only once per turn per creature. ***Frost Resistance***. I have Resistance to Cold damage.",
					"***Biting Cold***. My weapons, Ranger spells, and Ranger features ignore Cold damage Resistance.",
				]);
			}),
			descriptionFull: [
				"You gain the following benefits.",
				"***Biting Cold***. Damage from your weapon attacks, Ranger spells, and Ranger features ignores Resistance to Cold damage.",
				"***Frost Resistance***. You have Resistance to Cold damage.",
				"***Polar Strikes***. When you hit a creature with an attack roll using a weapon, you can deal an extra 1d4 Cold damage to the target, which can take this extra damage only once per turn. When you reach Ranger level 11, this extra damage increases to 1d6.",
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "+1d" + (n < 11 ? 4 : 6) + " Cold " + (typePF ? "dmg" : "damage") + " 1/turn per target";
			}),
			dmgres: ["Cold"],
			spellcastingExtra: ["ice knife", "hold person", "remove curse", "ice storm", "cone of cold"],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.isWeapon && classes.known.ranger) {
							var die = classes.known.ranger.level < 11 ? 4 : 6;
							fields.Description += (fields.Description ? "; " : "") + "+1d" + die + " Cold damage 1/turn per target";
						}
					},
					"When I hit a creature with an attack roll using a weapon, I can deal an extra 1d4 Cold damage to the target, which can take this extra damage only once per turn. When you reach Ranger level 11, this extra damage increases to 1d6.",
				],
			},
		},
		"subclassfeature3.1": {
			name: "Hunter's Rime",
			source: [["FRHoF", 21]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"When I cast *Hunter's Mark*, I gain 1d10+" + n + " Temporary Hit Points (Ranger level).",
					"While a creature is marked by my *Hunter's Mark*, it can't take the Disengage action.",
				]);
			}),
			descriptionFull: [
				"Ice rimes you and your prey, protecting you and slowing them. When you cast *Hunter's Mark*, you gain Temporary Hit Points equal to 1d10 plus your Ranger level.",
				"Additionally, while a creature is marked by your *Hunter's Mark*, it can't take the Disengage action.",
			],
			additional: levels.map(function (n) {
				return n < 3 ? "" : "1d10+" + n + " Temp HP";
			}),
		},
		/* Not needed, as its spells are added with spellcastingExtra to Frigid Explorer
		"subclassfeature3.2": {
			name: "Winter Walker Spells",
			source: [["FRHoF", 22]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Ranger level specified in the Winter Walker Spells table, you thereafter always have the listed spells prepared.",
				[
					["Ranger Level", "Spells"],
					["3", "*Ice Knife*"],
					["5", "*Hold Person*"],
					["9", "*Remove Curse*"],
					["13", "*Ice Storm*"],
					["17", "*Cone of Cold*"],
				],
			],
		},
		*/
		"subclassfeature7": {
			name: "Fortifying Soul",
			source: [["FRHoF", 22]],
			minlevel: 7,
			description: levels.map(function (n) {
				return desc("As a Magic action, my Wisdom modifier number of creatures (min 1) I see regain 1d10+" + n + " HP (Ranger level) and have Advantage on saves to avoid or end being Frightened for 1 hour.");
			}),
			descriptionFull: [
				"Your experience surviving harrowing environments allows you to bolster your allies in addition to yourself. As a Magic action, choose a number of creatures you can see equal to your Wisdom modifier (minimum of one). Each chosen creature regains Hit Points equal to 1d10 plus your Ranger level and has Advantage on saving throws to avoid or end the Frightened condition for 1 hour.",
				"Once you use this feature, you can't use it again until you finish a Long Rest.",
			],
			additional: levels.map(function (n) {
				return n < 7 ? "" : "1d10+" + n + " HP";
			}),
			usages: 1,
			recovery: "Long Rest",
			action: [["action", ""]],
		},
		"subclassfeature11": {
			name: "Chilling Retribution",
			source: [["FRHoF", 22]],
			minlevel: 11,
			description: desc("As a Reaction when a creature hits me with an attack roll, I can have it make a Wisdom save or be Stunned until the end of my next turn. While Stunned, the creature has 0 Speed."),
			descriptionFull: [
				"When a creature hits you with an attack roll, you can take a Reaction to force the creature to make a Wisdom saving throw against your spell save DC. On a failed save, the target has the Stunned condition until the end of your next turn. While the target is Stunned, its Speed is reduced to 0 feet.",
				"You can use this feature a number of times equal to your Wisdom modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			],
			usages: (typePF ? "Wis" : "Wisdom") + " modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "Long Rest",
			action: [["reaction", ""]],
		},
		"subclassfeature15": {
			name: "Frozen Haunt",
			source: [["FRHoF", 22]],
			minlevel: 15,
			description: desc([
				"When I cast *Hunter's Mark*, I can adopt a ghostly form while it lasts to gain the following" + (typePF ? " effects." : "."),
				" \u2022 When I adopt this form and at the start of each of my turns, each creature of my choice in a 15-ft Emanation originating from me takes 2d4 Cold damage.",
				" \u2022 I have Immunity to Cold damage, and the Grappled, Prone, and Restrained conditions.",
				" \u2022 I can move through creatures and objects as Difficult Terrain, but if I end my turn inside one I take 1d10 Force damage. If the form ends while inside, I'm pushed to an empty space.",
				"I can expend a level 4+ spell slot (SS 4+) to restore my use of this feature.",
			]),
			descriptionFull: [
				"When you cast *Hunter's Mark*, you can adopt a ghostly, snowy form. This form lasts until the spell ends, and while you are in this form, you gain the following benefits. Once you use this feature, you can't use it again until you finish a Long Rest unless you expend a level 4+ spell slot (no action required).",
				"***Frozen Soul***. You have Immunity to Cold damage. When you first adopt this form and at the start of each of your subsequent turns, each creature of your choice in a 15-foot Emanation originating from you takes 2d4 Cold damage.",
				"***Partially Incorporeal***. You have Immunity to the Grappled, Prone, and Restrained conditions. You can move through creatures and objects as if they were Difficult Terrain, but you take 1d10 Force damage if you end your turn inside a creature or an object. If the form ends while you are inside a creature or an object, you are shunted to the nearest unoccupied space.",
			],
			usages: 1,
			recovery: "Long Rest",
			altResource: "SS 4+",
		},
	},
}, true);
AddSubClass("rogue", "scion of the three", {
	regExpSearch: /^(?=.*scion)(?=.*three).*$/i,
	subname: "Scion of the Three",
	source: [["FRHoF", 23]],
	features: {
		"subclassfeature3": { // includes Aura of Malevolence and the Cutthroat of Dread Incarnate
			name: "Bloodthirst",
			source: [["FRHoF", 23]],
			minlevel: 3,
			description: levels.map(function (n) {
				var txt = [
					"As a Reaction when an enemy I can see within 30 ft takes damage and is Bloodied but not killed, I can teleport to an empty space I see within 5 ft of it and make one melee attack.",
				];
				if (n >= 13) txt.push("Creatures of my choice within 10 ft of either the space I left or my destination (my choice) take my Intelligence modifier in damage of my Dread Allegiance type, ignoring Resistance.");
				return desc(txt);
			}),
			descriptionFull: "When an enemy you can see within 30 feet of yourself takes damage and is Bloodied after taking that damage but not killed outright, you can take a Reaction and teleport to an unoccupied space you can see within 5 feet of that enemy. You can then make one melee attack. You can use this feature a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest.",
			usages: levels.map(function (n) {
				return n < 17 ? "Intelligence modifier per " : typePF ? "Int mod per " : "Int modifier per ";
			}),
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			additional: levels.map(function (n) {
				return n < 17 ? "" :  "regain 1/SR";
			}),
			action: [["reaction", ""]],
		},
		"subclassfeature3.1": {
			name: "Dread Allegiance",
			source: [["FRHoF", 23]],
			minlevel: 3,
			description: desc([
				[
					[],
					["I choose one of the Dead Three to grant", "**God**", "**Resistance**", "**Cantrip**"],
					["me a damage Resistance and a cantrip", "Bane", "Psychic", "*Minor Illusion*"],
					["using Intelligence as spellcasting ability.", "Bhaal", "Poison", "*Blade Ward*"],
					["I can change my choice after a Long Rest.", "Myrkul", "Necrotic", "*Chill Touch*"],
				],
			]),
			descriptionFull: [
				"Choose one of the Dead Three: Bane, Bhaal, or Myrkul. You gain Resistance to one type of damage and the ability to cast a cantrip, as detailed in the table below; Intelligence is your spellcasting ability for this cantrip. When you finish a Long Rest, you can change your choice.",
				[
					["God", "Damage Resistance", "Cantrip"],
					["Bane", "Psychic", "*Minor Illusion*"],
					["Bhaal", "Poison", "*Blade Ward*"],
					["Myrkul", "Necrotic", "*Chill Touch*"],
				],
			],
			dmgres: [
				["Psychic", "Psychic (Bane)"],
				["Poison", "Poison (Bhaal)"],
				["Necrotic", "Necrotic (Myrkul)"],
			],
			spellcastingBonus: [{
				spellcastingAbility: 4,
				name: "Dread Allegiance: Bane",
				spells: ["minor illusion"],
				selection: ["minor illusion"],
				firstCol: "checkbox",
			}, {
				name: "Dread Allegiance: Bhaal",
				spells: ["blade ward"],
				selection: ["blade ward"],
				firstCol: "checkbox",
			}, {
				name: "Dread Allegiance: Myrkul",
				spells: ["chill touch"],
				selection: ["chill touch"],
				firstCol: "checkbox",
			}],
			spellChanges: {
				"minor illusion": {
					name: "Minor Illusion (Bane)",
					changes: "I gain this cantrip when I choose Bane for my Dread Allegiance feature after a Long Rest.",
				},
				"blade ward": {
					name: "Blade Ward (Bhaal)",
					changes: "I gain this cantrip when I choose Bhaal for my Dread Allegiance feature after a Long Rest.",
				},
				"chill touch": {
					name: "Chill Touch (Myrkul)",
					changes: "I gain this cantrip when I choose Myrkul for my Dread Allegiance feature after a Long Rest.",
				},
			},
		},
		"subclassfeature9": {
			name: "Strike Fear",
			source: [["FRHoF", 23]],
			minlevel: 9,
			description: " [extra Cunning Strike option]",
			descriptionFull: [
				"You gain the following Cunning Strike option.",
				"***Terrify (Cost: 1d6)***. The target must succeed on a Wisdom saving throw, or it has the Frightened condition for 1 minute. While the target is Frightened in this way, you have Advantage on attack rolls against the target.",
				"The Frightened target repeats the save at the end of each of its turns, ending the effect on itself on a success.",
			],
			"terrify cunning strike": {
				name: "Terrify",
				extraname: "Cunning Strike",
				source: [["FRHoF", 23]],
				description: desc("The target must make a Wisdom save or be Frightened for 1 minute. It can repeat the save at the end of its turns. While Frightened in this way, I have Advantage on attack rolls against it."),
				additional: "1d6 cost",
			},
			autoSelectExtrachoices: [{ extrachoice: "terrify cunning strike" }],
		},
		"subclassfeature13": {
			name: "Aura of Malevolence",
			source: [["FRHoF", 24]],
			minlevel: 13,
			description: " [improves Bloodthirst]",
			descriptionFull: "You radiate malignant power associated with one of the Dead Three. When you use Bloodthirst and teleport, each creature of your choice within 10 feet of either the space you left or your destination space (your choice) takes damage equal to your Intelligence modifier; the damage type is the same as the damage Resistance granted by your choice in the Dread Allegiance feature. Damage dealt by this feature ignores Resistance.",
		},
		"subclassfeature17": {
			name: "Dread Incarnate",
			source: [["FRHoF", 24]],
			minlevel: 17,
			description: " [improves Bloodthirst: regain 1/SR]" + desc("When I roll Sneak Attack damage, I can treat a roll of 1 or 2 on a die as a 3."),
			descriptionFull: [
				"You gain the following benefits.",
				"***Cutthroat***. You regain one expended use of Bloodthirst when you finish a Short Rest.",
				"***Murderous Intent***. When you roll for your Sneak Attack damage, you can treat a roll of a 1 or 2 on the die as a 3.",
			],
		},
	},
}, true);
AddSubClass("sorcerer", "spellfire", {
	regExpSearch: /^(?=.*spellfire)(?=.*sorcer(y|er)).*$/i,
	regExpSearch: /spellfire/i,
	subname: "Spellfire Sorcery",
	subnameShort: "Spellfire",
	source: [["FRHoF", 24]],
	subname: "Spellfire Sorcerer",
	features: {
		"subclassfeature3": { // includes Honed Spellfire
			name: "Spellfire Burst",
			source: [["FRHoF", 24]],
			minlevel: 3,
			description: levels.map(function (n) {
				return desc([
					"Once per turn when I expend 1+ Sorcery Point as part of a Magic action or a Bonus Action on my turn, I can also unleash one of the following magical effects.",
					" \u2022 ***Bolstering Flames***. I or a creature I" + (typePF || n < 14 ? " can" : "") + " see within 30 ft gains 1d4" + (n < 14 ? "" : " + " + n) + " + Cha mod Temp HP.",
					" \u2022 ***Radiant Fire***. A creature I can see within 30 ft takes 1d" + (n < 14 ? 4 : 8) + " Fire or Radiant damage" + (typePF ? " (my choice)." : "."),
				]);
			}),
			descriptionFull: [
				"When you spend at least 1 Sorcery Point as part of the Magic action or a Bonus Action on your turn, you can unleash one of the following magical effects of your choice. You can do so only once per turn.",
				"***Bolstering Flames***. You or one creature you can see within 30 feet of yourself gains Temporary Hit Points equal to 1d4 plus your Charisma modifier.",
				"***Radiant Fire***. One creature you can see within 30 feet of yourself takes 1d4 Fire or Radiant damage (your choice).",
			],
			spellcastingExtra: ["cure wounds", "guiding bolt", "lesser restoration", "scorching ray", "aura of vitality", "dispel magic", "fire shield", "wall of fire", "greater restoration", "flame strike"],
			spellcastingExtraApplyNonconform: true,
		},
		/* Not needed, as its spells are added with spellcastingExtra to Spellfire Burst
		"subclassfeature3.1": {
			name: "Spellfire Spells",
			source: [["FRHoF", 24]],
			minlevel: 3,
			descriptionFull: [
				"When you reach a Sorcerer level specified in the Spellfire Spells table, you thereafter always have the listed spells prepared.",
				[
					["Sorcerer Level", "Spells"],
					["3", "*Cure Wounds*, *Guiding Bolt*, *Lesser Restoration*, *Scorching Ray*"],
					["5", "*Aura of Vitality*, *Dispel Magic*"],
					["7", "*Fire Shield*, *Wall of Fire*"],
					["9", "*Greater Restoration*, *Flame Strike*"],
				],
			],
		},
		*/
		"subclassfeature6": {
			name: "Absorb Spells",
			source: [["FRHoF", 25]],
			minlevel: 6,
			description: desc([
				"I always have *Counterspell* prepared.",
				"Whenever a target fails its save against a *Counterspell* I cast, I regain 1d4 Sorcery Points.",
			]),
			descriptionFull: [
				"You always have *Counterspell* prepared.",
				"Additionally, whenever a target fails the saving throw against a *Counterspell* you cast, you regain 1d4 Sorcery Points.",
			],
			spellcastingBonus: [{
				name: "Absorb Spells",
				spells: ["counterspell"],
				selection: ["counterspell"],
				firstCol: "markedbox",
			}],
		},
		"subclassfeature14": {
			name: "Honed Spellfire",
			source: [["FRHoF", 25]],
			minlevel: 14,
			description: " [improves Spellfire Burst]",
			descriptionFull: "Your Spellfire Burst improves. You add your Sorcerer level to the Temporary Hit Points gained from Bolstering Flames, and the damage of Radiant Fire increases to 1d8.",
		},
		"subclassfeature18": {
			name: "Crown of Spellfire",
			source: [["FRHoF", 25]],
			minlevel: 18,
			description: desc([
				"When I use Innate Sorcery, I can also gain these benefits while it lasts.",
				" \u2022 ***Burning Life Force***. Once per turn when I'm hit by an attack roll, I can expend and roll up to my Charisma modifier (min 1) Hit Point Dice to reduce the damage by the total.",
				" \u2022 ***Flight***. I have a 60 ft Fly Speed and can hover.",
				" \u2022 ***Spell Avoidance***. When I make a save against a spell or magical effect to take only half damage, I take none on a success and half on a failure. I can't use this while Incapacitated.",
				"I can expend 5 Sorcery Points to restore use of this feature.",
			]),
			descriptionFull: [
				"When you use Innate Sorcery, you can alter it and infuse yourself with the essence of spellfire, gaining the following benefits while this use of Innate Sorcery is active. Once you use this feature to alter Innate Sorcery, you can't use it again until you finish a Long Rest unless you spend 5 Sorcery Points (no action required) to restore your use of it.",
				"***Burning Life Force***. Once per turn when you are hit by an attack roll, you can expend a number of Hit Point Dice, up to a maximum equal to your Charisma modifier (minimum of one). Roll the expended dice, and reduce the amount of damage from that attack equal to the total rolled.",
				"***Flight***. You gain a Fly Speed of 60 feet and can hover.",
				"***Spell Avoidance***. When you're subjected to a spell or magical effect that allows you to make a saving throw to take only half damage, you instead take no damage if you succeed on the saving throw and only half damage if you fail. You can't use this benefit if you have the Incapacitated condition.",
			],
			usages: 1,
			recovery: "Long Rest",
			altResource: "5 SP",
		},
	},
}, true);
AddSubClass("wizard", "bladesinger", {
	regExpSearch: /bladesing(er|ing)/i,
	subname: "Bladesinger",
	source: [["FRHoF", 26]],
	fullname: "Bladesinger",
	attacks: [1, 1, 1, 1, 1, 2],
	features: {
		"subclassfeature3": {
			name: "Bladesong",
			source: [["FRHoF", 26]],
			minlevel: 3,
			description: desc([
				"As a Bonus Action while not using armor or a Shield, I can start the Bladesong for 1 " + (typePF ? "minute" : "min") + ". It ends if I'm Incapacitated, don armor or a Shield, or attack with a weapon using two hands. I can dismiss it at any time. I regain 1 use when I use Arcane Recovery. I gain the following " + (typePF ? "during." : ""),
				" \u2022 ***Agility***. I add my Intelligence modifier to my AC (min +1), my Speed increases by 10 ft,",
				"   and I have Advantage on Dexterity (Acrobatics) checks.",
				" \u2022 ***Bladework***. I can use Intelligence instead of Str or Dex for weapons I'm proficient with.",
				" \u2022 ***Focus***. I can add my Intelligence modifier to Constitution saves to maintain Concentration.",
			]),
			descriptionFull: [
				"As a Bonus Action, you invoke an elven magic called the Bladesong, provided you aren't wearing armor or using a Shield.",
				"The Bladesong lasts for 1 minute and ends early if you have the Incapacitated condition, if you don armor or a Shield, or if you use two hands to make an attack with a weapon. You can dismiss the Bladesong at any time (no action required).",
				"While the Bladesong is active, you gain the following benefits. You can invoke the Bladesong a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest. You regain one expended use when you use Arcane Recovery.",
				"***Agility***. You gain a bonus to your AC equal to your Intelligence modifier (minimum of +1), and your Speed increases by 10 feet. In addition, you have Advantage on Dexterity (Acrobatics) checks.",
				"***Bladework***. Whenever you attack with a weapon with which you have proficiency, you can use your Intelligence modifier for the attack and damage rolls instead of using Strength or Dexterity.",
				"***Focus***. When you make a Constitution saving throw to maintain Concentration, you can add your Intelligence modifier to the total.",
			],
			usages: "Intelligence modifier per ",
			usagescalc: "event.value = Math.max(1, What('Int Mod'));",
			recovery: "Long Rest",
			action: [["bonus action", " (start)"]],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.isWeapon && fields.Proficiency && /blade.?song/i.test(v.WeaponTextName) && (fields.Mod === 1 || fields.Mod === 2) && Number(What("Int Mod")) > Number(What(AbilityScores.abbreviations[fields.Mod - 1] + " Mod"))) {
							fields.Mod = 4;
						}
					},
					"If I include the word \"Bladesong\" in the name of a weapon I'm proficient with, it uses Intelligence for its attack and damage rolls instead of Strength or Dexterity.",
					50,
				],
			},
		},
		"subclassfeature3.1": function () {
			var txt = "I can use a Melee weapon I'm proficient with as a Spellcasting Focus for my Wizard spells.";
			var part = (typePF ? " and" : " \x26") + " Martial Melee weapons that aren't Heavy or Two-Handed.";
			var obj = {
				name: "Training in War and Song",
				source: [["FRHoF", 27]],
				minlevel: 3,
				description: ' #[Select option with "Choose Feature"]#' + desc([
					'I gain proficiency with Martial Melee weapons without the Heavy or Two-Handed property, and in Acrobatics, Athletics, Performance, or Persuasion (use "Choose Feature" button).',
					txt,
				]),
				descriptionFull: [
					"You gain proficiency with all Melee Martial weapons that don't have the Two-Handed or Heavy property. You can use a Melee weapon with which you have proficiency as a Spellcasting Focus for your Wizard spells.",
					"You also gain proficiency in one of the following skills of your choice: Acrobatics, Athletics, Performance, or Persuasion.",
				],
				weaponProfs: [false, false, ["Martial Melee (not Heavy or Two-Handed)"]],
				calcChanges: {
					atkAdd: [
						function (fields, v) {
							if (!fields.Proficiency && v.isMeleeWeapon && /martial/i.test(v.theWea.type) && !/\b(heavy|two-handed)\b/i.test(fields.Description)) {
								fields.Proficiency = true;
							}
						},
						"I am proficient with Martial Melee weapons that don't have the Heavy or Two-Handed property.",
						10,
					],
				},
				choices: ["Acrobatics", "Athletics", "Performance", "Persuasion"],
			};
			obj.choices.forEach(function (choice) {
				var choiceLC = choice.toLowerCase();
				obj[choiceLC] = {
					name: "Training in War and Song: " + choice,
					description: desc([
						"I'm proficient in " + choice + part,
						txt,
					]),
					skills: [choice],
				};
			});
			return obj;
		}(),
		"subclassfeature6": {
			name: "Extra Attack",
			source: [["FRHoF", 27]],
			minlevel: 6,
			description: desc([
				"I can attack twice when I take the Attack action on my turn.",
				"I can cast a Wizard cantrip with a casting time of an action in place of one of those attacks.",
			]),
			descriptionFull: "You can attack twice, instead of once, whenever you take the Attack action on your turn. Moreover, you can cast one of your Wizard cantrips that has a casting time of an action in place of one of those attacks.",
		},
		"subclassfeature10": {
			name: "Song of Defense",
			source: [["FRHoF", 27]],
			minlevel: 10,
			description: desc("As a Reaction when I take damage while my Bladesong is active, I can expend a spell slot to reduce the damage by an amount equal to five times the spell slot's level."),
			descriptionFull: "When you take damage while your Bladesong is active, you can take a Reaction to expend one spell slot and reduce the damage taken by an amount equal to five times the spell slot's level.",
			action: [["reaction", " (in Bladesong)"]],
		},
		"subclassfeature14": {
			name: "Song of Victory",
			source: [["FRHoF", 27]],
			minlevel: 14,
			description: desc("After I cast a spell that has a casting time of an action, I can make one attack with a weapon as a Bonus Action."),
			descriptionFull: "After you cast a spell that has a casting time of an action, you can make one attack with a weapon as a Bonus Action.",
			action: [["bonus action", " (after action spell)"]],
		},
	},
}, true);

// Backgrounds and their corresponding Background Features
BackgroundList["chondathan freebooter"] = {
	regExpSearch: /^(?=.*chondathan)(?=.*freebooter).*$/i,
	name: "Chondathan Freebooter",
	source: [["FRHoF", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Wisdom",
	skills: ["Athletics", "Sleight of Hand"],
	toolProfs: ["Weaver's Tools"],
	gold: 38,
	equipleft: [
		["Backpack, with:", "", 5],
		["Ball bearings", "", 2],
		["Basket", "", 2],
		["Bedroll", "", 7],
		["Bucket", "", 2],
		["Rations, days of", 3, 2],
		["Rope", "", 5],
		["Signal whistle", "", ""],
		["Weaver's tools", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", "", 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Chondathan Freebooter",
};
BackgroundFeatureList["chondathan freebooter"] = {
	description: "Though most youths in Chondath accept their compulsory military service, I bristled at that authoritarian attempt to control my life. I forsook my nationhood and given name and worked as a freebooter on the first ship that would have me, travelling the Vilhon Reach, Though I've never sailed far from land, I " + (typePF ? "with" : "have") + " deep local connections and broad experience.",
	source: [["FRHoF", 28]],
	featsAdd: ["Skilled"],
	descriptionFull: "Though most youths in Chondath accept their four-year term of compulsory military service, you bristled at that authoritarian attempt to control your life. You forsook your nationhood, discarded your given name, and worked as a freebooter with the first ship that would have you. Since then, you've traveled the Vilhon Reach. Though you've never sailed more than a few dozen leagues from land, you make up for it with deep local connections and the breadth of your experiences.",
};
BackgroundList["dead magic dweller"] = {
	regExpSearch: /^(?=.*dead)(?=.*magic)(?=.*dweller).*$/i,
	name: "Dead Magic Dweller",
	source: [["FRHoF", 28]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Wisdom",
	skills: ["Medicine", "Survival"],
	toolProfs: ["Leatherworker's Tools"],
	gold: 32,
	equipleft: [
		["Bedroll", "", 7],
		["Blanket", "", 3],
		["Healer's kit", "", 3],
		["Leatherworker's tools", "", 5],
		["Rations, days of", 3, 2],
		["Tinderbox", "", 1],
		["Torch", 5, 1],
		["Two-person tent", "", 20],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Greatclub", "", 10],
		["10-ft pole", "", 7],
	],
	equip1stPage: { weapons: ["Greatclub"] },
	feature: "Dead Magic Dweller",
};
BackgroundFeatureList["dead magic dweller"] = {
	description: "I made my life in the Anauroch desert as its dead magic zones are anathema to spellcasters and monsters that rely on magic. Perhaps I'm on the run from Red Wizards or I ran afoul of a djinni in Calimshan. After a long time, I'm stronger, wiser, and armed with hard-earned knowledge of desert medicine and wasteland survival.",
	source: [["FRHoF", 28]],
	featsAdd: ["Healer"],
	descriptionFull: "The dead magic zones of the Anauroch desert are anathema to spellcasters and monsters that rely on magic\u2014which is exactly why you made your life there. Perhaps you're on the run from Red Wizards, or you ran afoul of a powerful djinni in Calimshan. Whatever the case, you decided that living in Anauroch was your best option. After long months or years, you're stronger, wiser, and armed with hard-earned knowledge of desert medicine and wasteland survival.",
};
BackgroundList["dragon cultist"] = {
	regExpSearch: /^(?=.*dragon)(?=.*cultist).*$/i,
	name: "Dragon Cultist",
	source: [["FRHoF", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Intelligence",
	skills: ["Deception", "Stealth"],
	toolProfs: ["Calligrapher's Supplies"],
	gold: 30,
	equipleft: [
		["Calligrapher's supplies", "", 5],
		["Glass bottle", "", 2],
		["Lamp", "", 1],
		["Manacles", "", 6],
		["Oil, flasks of", 5, 1],
		["Rope", "", 5],
	],
	equipright: [
		["Robe", "", 4],
		["Dagger", "", 1],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Dragon Cultist",
};
BackgroundFeatureList["dragon cultist"] = {
	description: "I am an initiate of the Cult of the Dragon. I discovered or was brought to a cell cult, where I exemplified the values honored by dragon cultists: duplicity, secrecy, and determination. For my oath to serve, the cult offered me the company of fellow dragon worshipers and resources to further my studies in the realms of arcana and occultism.",
	source: [["FRHoF", 29]],
	featsAdd: ["Cult of the Dragon Initiate"],
	descriptionFull: "You are an initiate of the Cult of the Dragon. You discovered or were brought to a cell cult, where you exemplified the values honored by dragon cultists: duplicity, secrecy, and determination. In exchange for your oath to serve the cult, the cult offered you the company of fellow dragon worshipers, plus access to resources that might help further your studies in the realms of arcana and occultism.",
};
BackgroundList["emerald enclave caretaker"] = {
	regExpSearch: /^(?=.*emerald)(?=.*enclave)(?=.*caretaker).*$/i,
	name: "Emerald Enclave Caretaker",
	source: [["FRHoF", 29]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Wisdom",
	skills: ["Nature", "Survival"],
	toolProfs: ["Herbalism Kit"],
	gold: 13,
	equipleft: [
		["Bedroll", "", 7],
		["Blanket", "", 3],
		["Herbalism kit", "", 3],
		["Two-person tent", "", 20],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Shortbow", "", 2],
		["Arrows", 20, 0.05],
		["Pouch", "", 1],
	],
	equip1stPage: {
		weapons: ["Shortbow"],
		ammo: [["Arrows", 20]],
	},
	feature: "Emerald Enclave Caretaker",
};
BackgroundFeatureList["emerald enclave caretaker"] = {
	description: "As a Caretaker with the Emerald Enclave, I take care of those who care for the world. By myself or alongside fellow members, I've learned essential skills for living with the land: how to track game, forage useful herbs, and forecast the weather. I use these talents to maintain the balance between civilization and the wilds and to rid the world of unnatural creatures.",
	source: [["FRHoF", 29]],
	featsAdd: ["Emerald Enclave Fledgling"],
	descriptionFull: "As a Caretaker with the Emerald Enclave, you take care of those who care for the world. Either alongside your fellow Emerald Enclave members or by yourself, you've learned essential skills for living with the land: how to track game, where to forage for useful herbs, and even how to forecast the weather. You use these talents to maintain the balance between civilization and the wilds and to rid the world of unnatural creatures.",
};
BackgroundList["flaming fist mercenary"] = {
	regExpSearch: /^(?=.*flaming)(?=.*fist)(?=.*mercenary).*$/i,
	name: "Flaming Fist Mercenary",
	source: [["FRHoF", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Charisma",
	skills: ["Intimidation", "Perception"],
	toolProfs: ["Smith's Tools"],
	gold: 4,
	equipleft: [
		["Manacles", "", 6],
		["Portable ram", "", 35],
		["Smith's tools", "", 8],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Mace", "", 4],
	],
	equip1stPage: { weapons: ["Mace"] },
	feature: "Flaming Fist Mercenary",
};
BackgroundFeatureList["flaming fist mercenary"] = {
	description: "The chief law enforcement branch of Baldur's Gate is the Flaming Fist" + (typePF ? ", a brawny mercenary guild led by the city's grand duke" : "") + ". I once served as a Flaming Fist, where I learned to preempt trouble with my intimidating stare and, when necessary, absorb deadly blows. Flaming Fists are known as some of the toughest warriors along the Sword Coast, and I seek to maintain that reputation.",
	source: [["FRHoF", 30]],
	featsAdd: ["Tough"],
	descriptionFull: "The chief law enforcement branch of Baldur's Gate is the Flaming Fist, a brawny mercenary guild led by the city's grand duke. You once served as a Flaming Fist, where you learned how to preempt trouble with your intimidating stare and, when necessary, absorb deadly blows. Flaming Fist mercenaries, active or retired, are known as some of the toughest, most resilient warriors along the Sword Coast, and you seek to maintain that reputation.",
};
BackgroundList["genie touched"] = {
	regExpSearch: /^(?=.*genie)(?=.*touched).*$/i,
	name: "Genie Touched",
	source: [["FRHoF", 30]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Wisdom, and Charisma",
	skills: ["Perception", "Persuasion"],
	toolProfs: ["Glassblower's Tools"],
	gold: 2,
	equipleft: [
		["Glassblower's tools", "", 5],
		["Lamp", "", 1],
		["Oil, flasks of", 3, 1],
		["Waterskin", "", 5],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Light hammer", "", 2],
	],
	equip1stPage: { weapons: ["Light Hammer"] },
	feature: "Genie Touched",
};
BackgroundFeatureList["genie touched"] = {
	description: "Although genies no longer rule Calimshan, genie magic is still common in my homeland. Perhaps I" + (typePF ? " inadvertently" : "") + " summoned a djinni from a magic lamp, or came upon an oasis guarded by a marid. A dao might have saved me from a landslide, or I bargained with an efreeti" + (typePF ? " for fleeting wealth" : "") + ". Either way, it left me with a keen eye, a silver tongue, and more than a touch of magic.",
	source: [["FRHoF", 30]],
	featsAdd: [{ key: "magic initiate", choice: "wizard" }],
	descriptionFull: "Although genies no longer rule Calimshan, genie magic is still common in your homeland. Perhaps you inadvertently summoned a djinni from a magic lamp, or maybe you came upon an oasis guarded by a marid. A dao might have saved you from a landslide, or you bargained with an efreeti for fleeting wealth. However your fate intersected with that of a genie, the experience left you with a keen eye, a silver tongue, and more than a touch of magic.",
};
BackgroundList["harper"] = {
	regExpSearch: /harper/i,
	name: "Harper",
	source: [["FRHoF", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Charisma",
	skills: ["Performance", "Sleight of Hand"],
	toolProfs: ["Disguise Kit"],
	gold: 14,
	equipleft: [
		["Bedroll", "", 7],
		["Costume", "", 4],
		["Disguise kit", "", 3],
		["Grappling hook", "", 4],
		["Rope", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Harper",
};
BackgroundFeatureList["harper"] = {
	description: "I accepted an invitation to join the Harpers, pledging an oath to uphold the Harper code and act in service to the common good. Like all Harpers, I value teamwork but know when it's best to go it alone. Harper veterans taught me the order's secrets, magical melodies, special watchwords, and legerdemain, to surveil and undermine the forces of evil.",
	source: [["FRHoF", 31]],
	featsAdd: ["Harper Agent"],
	descriptionFull: "You accepted an invitation to join the Harpers, pledging an oath to uphold the Harper code and act in service to the common good. Like all Harpers, you understand the value of teamwork as well as when it's best to go it alone. Harper veterans have taught you the order's secrets\u2014magical melodies, special watchwords, and legerdemain\u2014and have entrusted you to use such knowledge to surveil and undermine the forces of evil.",
};
BackgroundList["ice fisher"] = {
	regExpSearch: /^(?=.*ice)(?=.*fisher).*$/i,
	name: "Ice Fisher",
	source: [["FRHoF", 31]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Constitution",
	skills: ["Animal Handling", "Athletics"],
	toolProfs: ["Woodcarver's Tools"],
	gold: 32,
	equipleft: [
		["Basket", "", 2],
		["Block and tackle", "", 5],
		["Chain", "", 10],
		["Hunting trap", "", 25],
		["Rations, days of", 3, 2],
		["Woodcarver's tools", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["10-ft pole", "", 7],
		["Net", "", 3],
	],
	equip1stPage: { weapons: ["Net"] },
	feature: "Ice Fisher",
	// from GoS (Fisher):
	traitsOriginName: "Fisher",
	traitsSourceString: "GoS 29",
	trait: [
		"I am unmoved by the wrath of nature.",
		"My friends are my crew; we sink or float together.",
		"I need long stretches of quiet to clear my head.",
		"Rich folk don't know the satisfaction of hard work.",
		"I laugh heartily, feel deeply, and fear nothing.",
		"I work hard; nature offers no handouts.",
		"I dislike bargaining; state your price and mean it.",
		"Luck favors me, and I take risks others might not.",
	],
	ideal: [
		"**Camaraderie**. Good people make even the longest voyage bearable. (Good)",
		"**Luck**. Our luck depends on respecting its rules\u2014now throw this salt over your shoulder. (Lawful)",
		"**Daring**. The richest bounty goes to those who risk everything. (Chaotic)",
		"**Plunder**. Take all that you can and leave nothing for the scavengers. (Evil)",
		"**Balance**. Do not fish the same spot twice in a row; suppress your greed, and nature will reward you. (Neutral)",
		"**Hard Work**. No wave can move a soul hard at work. (Any)",
	],
	bond: [
		"I lost something important in the deep sea, and I intend to find it.",
		"Someone else's greed destroyed my livelihood, and I will be compensated.",
		"I will fish the many famous waters of this land.",
		"The gods saved me during a terrible storm, and I will honor their gift.",
		"My destiny awaits me at the bottom of a particular pond in the Feywild.",
		"I must repay my village's debt.",
	],
	flaw: [
		"I am judgmental, especially of those I deem homebodies or otherwise lazy.",
		"I become depressed and anxious if I'm away from the sea too long.",
		"I have lived a hard life and find it difficult to empathize with others.",
		"I am inclined to tell long-winded stories at inopportune times.",
		"I work hard, but I play harder.",
		"I am obsessed with catching an elusive aquatic beast, often to the detriment of other pursuits.",
	],
	extra: [
		"Select a Fishing Tale",
		"Lobster wrestling",
		"It dragged the boat",
		"Fins of pure gold",
		"Ghost fish",
		"Nemesis clam",
		"It swallowed the sun",
		"Dive into the abyss",
		"Love story",
	],
};
BackgroundFeatureList["ice fisher"] = {
	description: "I come from a proud line of ice fishers out of Ten-Towns in Icewind Dale. Catching knucklehead trout isn't the most glorious trade in the North, but it's an honest living. I've trained my senses for the slightest tug on the line, wrestled big trout out of ice-covered lakes, and gutted enough to feed my village many times over, toughening" + (typePF ? " my" : "") + " body and mind" + (typePF ? " for a life of adventuring" : "."),
	source: [["FRHoF", 31]],
	featsAdd: ["Alert"],
	descriptionFull: "You come from a proud line of ice fishers out of Ten-Towns in Icewind Dale. Catching knucklehead trout isn't the most glorious trade in the North, but it's an honest living. You've trained your senses for the slightest tug on the line, wrestled big trout out of ice-covered lakes, and gutted enough knucklehead trout to feed your village many times over. These experiences have toughened your body and mind for a life of adventuring.",
};
BackgroundList["knight of the gauntlet"] = {
	regExpSearch: /^(?=.*knight)(?=.*gauntlet).*$/i,
	name: "Knight of the Gauntlet",
	source: [["FRHoF", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Wisdom",
	skills: ["Athletics", "Medicine"],
	toolProfs: ["Smith's Tools"],
	gold: 9,
	equipleft: [
		["Bullseye lantern", "", 2],
		["Manacles", "", 6],
		["Oil, flasks of", 5, 1],
		["Smith's tools", "", 8],
		["Tinderbox", "", 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Holy symbol", "", ""],
		["Spear", "", 3],
	],
	equip1stPage: { weapons: ["Spear"] },
	feature: "Knight of the Gauntlet",
};
BackgroundFeatureList["knight of the gauntlet"] = {
	description: "Not all who answer the call of a higher power are content to pore over scripture in a temple. I chose the path of the holy warrior by joining the Order of the Gauntlet, with righteous scorn for evil, unswerving camaraderie for my siblings in arms, and compassion for the survivors of war. I've sworn not to rest until " + (typePF ? "light of justice has vanquished the shadow of" : "justice vanquishes") + " chaos across Faer\xFBn.",
	source: [["FRHoF", 32]],
	featsAdd: ["Tyro of the Gauntlet"],
	descriptionFull: "Not all who answer the call of a higher power are content to pore over scripture in a stuffy temple apse. You chose the path of the holy warrior by joining the Order of the Gauntlet. As a knight of the Gauntlet, you exercise righteous scorn for the forces of evil, unswerving camaraderie for your siblings in arms, and heartfelt compassion for the survivors of war. With weapon and holy symbol in hand, you've sworn not to rest until the light of justice has vanquished the shadow of chaos across Faer\xFBn.",
};
BackgroundList["lords' alliance vassal"] = {
	regExpSearch: /^(?=.*lords)(?=.*alliance)(?=.*vassal).*$/i,
	name: "Lords' Alliance Vassal",
	source: [["FRHoF", 32]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Intelligence, and Charisma",
	skills: ["Insight", "Persuasion"],
	toolProfs: ["Calligrapher's Supplies"],
	gold: 13,
	equipleft: [
		["Calligrapher's supplies", "", 5],
		["Ink", "", ""],
		["Ink pen", 5, ""],
		["Parchment, sheets of", 9, ""],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Javelin", 2, 2],
	],
	equip1stPage: { weapons: ["Javelin"] },
	feature: "Lords' Alliance Vassal",
};
BackgroundFeatureList["lords' alliance vassal"] = {
	description: "I've pledged my loyalty to a member-city of the Lords' Alliance and must uphold its tenets and increase safety and prosperity along the Sword Coast. I'm sworn to bring honor and glory to my lord's house, whether by securing trade roads for a Waterdeep merchant-lord or vanquishing monsters upriver of Daggerford. I'm as deft with a blade as with a quill.",
	source: [["FRHoF", 32]],
	featsAdd: ["Lords' Alliance Agent"],
	descriptionFull: "You've pledged your loyalty to a member-city of the Lords' Alliance. As an Alliance agent, you must uphold the tenets of the Alliance and seek to increase safety and prosperity along the Sword Coast. You're sworn to bring honor and glory to your lord's house, whether that means securing trade roads for a merchant-lord of Waterdeep or vanquishing monsters upriver of Daggerford. You've trained in the arts of swordplay and statecraft and are as deft with a blade as you are with a quill.",
};
BackgroundList["moonwell pilgrim"] = {
	regExpSearch: /^(?=.*moonwell)(?=.*pilgrim).*$/i,
	name: "Moonwell Pilgrim",
	source: [["FRHoF", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Wisdom, and Charisma",
	skills: ["Nature", "Performance"],
	toolProfs: ["Painter's Supplies"],
	gold: 38,
	equipleft: [
		["Bedroll", "", 7],
		["Bell", "", ""],
		["Painter's supplies", "", 5],
		["Robe", "", 4],
		["String", "", ""],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Quarterstaff", "", 4],
		["Pouch", "", 1],
	],
	equip1stPage: { weapons: ["Quarterstaff"] },
	feature: "Moonwell Pilgrim",
};
BackgroundFeatureList["moonwell pilgrim"] = {
	description: "Like many who hail from the Moonshae Isles, I grew up revering the blessed land, its unique gods, and the mysterious shrines called moonwells. I undertook a quest to commune with every moonwell on (or off) the map. Along my journeys, I collected Moonshavian folk songs, painted landscapes of enchanting vistas, and even learned to wield a bit of primal magic.",
	source: [["FRHoF", 33]],
	featsAdd: [{ key: "magic initiate", choice: "druid" }],
	descriptionFull: "Like many who hail from the Moonshae Isles, you grew up revering the blessed land, its unique gods, and the mysterious shrines called the moonwells. As a moonwell pilgrim, you undertook a quest to visit and commune with every moonwell on (or off) the map. Along your idyllic journeys, you collected a repertoire of Moonshavian folk songs, painted landscapes of enchanting vistas, and even learned how to wield a bit of primal magic.",
};
BackgroundList["mulhorandi tomb raider"] = {
	regExpSearch: /^(?=.*mulhorandi)(?=.*tomb)(?=.*raider).*$/i,
	name: "Mulhorandi Tomb Raider",
	source: [["FRHoF", 33]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Constitution, and Intelligence",
	skills: ["Investigation", "Religion"],
	toolProfs: ["Mason's Tools"],
	gold: 26,
	equipleft: [
		["Backpack, with:", "", 5],
		["Bedroll", "", 7],
		["Crowbar", "", 5],
		["Mason's tools", "", 8],
		["Rope", "", 5],
		["String", "", ""],
		["Tinderbox", "", 1],
		["Torch", 5, 1],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", "", 1],
		["Light hammer", "", 2],
		["10-ft ladder", "", 25],
		["10-ft pole", "", 7],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Dagger", "Light Hammer"] },
	feature: "Mulhorandi Tomb Raider",
};
BackgroundFeatureList["mulhorandi tomb raider"] = {
	description: "Growing up in a land of living god-kings, I heard countless stories of ancient empires and buried cities, where Mulhorand was a land overflowing with forgotten riches: priceless treasures awaiting anyone cunning and brave enough to seek them out. I've taken it upon myself to explore my homeland's crypts, tombs, and pyramids to reclaim my people's relics.",
	source: [["FRHoF", 33]],
	featsAdd: ["Lucky"],
	descriptionFull: "You grew up in a land of living god-kings, and as a child you were told countless stories of ancient empires and buried cities. In these tales, Mulhorand was a land overflowing with forgotten riches\u2014priceless treasures awaiting anyone cunning and brave enough to seek them out. You've taken it upon yourself to explore your homeland's crypts, tombs, and pyramids to reclaim your people's relics.",
};
BackgroundList["mythalkeeper"] = {
	regExpSearch: /mythalkeeper/i,
	name: "Mythalkeeper",
	source: [["FRHoF", 34]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Intelligence, Wisdom, and Charisma",
	skills: ["Arcana", "History"],
	toolProfs: ["Jeweler's Tools"],
	gold: 16,
	equipleft: [
		["Jeweler's tools", "", 2],
		["Perfume", "", ""],
		["Shovel", "", 5],
		["String", "", ""],
		["Waterskin", "", 5],
	],
	equipright: [
		["Robe", "", 4],
		["Quarterstaff", "", 4],
		["Pouch", "", 1],
	],
	equip1stPage: { weapons: ["Quarterstaff"] },
	feature: "Mythalkeeper",
};
BackgroundFeatureList["mythalkeeper"] = {
	description: "Mythals are sources of great magical power that can alter the Weave or even " + (typePF ? "the very nature of " : "") + "reality. Most were constructed in antiquity, and many are now damaged or dormant. As a mythalkeeper from the Dalelands, I likely first " + (typePF ? "experienced" : "saw") + " a mythal in the ruins of Myth Drannor. I roam Faer\xFBn in search of other ruined places of power to learn about mythals, or even restore" + (typePF ? " a malfunctioning" : "") + " one.",
	source: [["FRHoF", 34]],
	featsAdd: ["Crafter"],
	descriptionFull: "Mythals are sources of great magical power that can alter the Weave or even the very nature of reality. Most were constructed in antiquity, and many have since been damaged or gone dormant. As a mythalkeeper from the Dalelands, your first experience with a mythal was likely in the ruins of Myth Drannor. You roam Faer\xFBn in search of other ruined places of power, hoping to learn more about the history and powers of mythals\u2014or even restore a malfunctioning one.",
};
BackgroundList["purple dragon squire"] = {
	regExpSearch: /^(?=.*purple)(?=.*dragon)(?=.*squire).*$/i,
	name: "Purple Dragon Squire",
	source: [["FRHoF", 34]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Wisdom, and Charisma",
	skills: ["Animal Handling", "Insight"],
	toolProfs: ["Navigator's Tools"],
	gold: 9,
	equipleft: [
		["Navigator's tools", "", 2],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Spear", "", 3],
	],
	equip1stPage: { weapons: ["Spear"] },
	feature: "Purple Dragon Squire",
};
BackgroundFeatureList["purple dragon squire"] = {
	description: "I've pledged my life to the safety of Cormyr and sought admission to its order of elite warriors: the Purple Dragon Knights. Before I can join officially, I must serve as a knight's squire. I've found a liege willing to take me on and teach me the order's ways. Will I uphold the " + (typePF ? "Purple Dragon Knights'" : "knights'") + " ideals of glory, honor, and strength and prove myself worthy of knighthood?",
	source: [["FRHoF", 34]],
	featsAdd: ["Purple Dragon Rook"],
	descriptionFull: "You've pledged your life to the safety of Cormyr and sought admission to that realm's order of elite warriors: the Purple Dragon Knights. But before you have the chance to join the ranks officially, you must first serve as a knight's squire. You've found a liege willing to take you on and teach you the order's ways. Will you uphold the Purple Dragon Knights' ideals of glory, honor, and strength and prove yourself worthy of knighthood?",
};
BackgroundList["rashemi wanderer"] = {
	regExpSearch: /^(?=.*rashemi)(?=.*wanderer).*$/i,
	name: "Rashemi Wanderer",
	source: [["FRHoF", 35]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Constitution, and Charisma",
	skills: ["Intimidation", "Perception"],
	toolProfs: ["Cartographer's Tools"],
	gold: 23,
	equipleft: [
		["Backpack, with:", "", 5],
		["Bedroll", "", 7],
		["Cartographer's tools", "", 6],
		["Hooded lantern", "", 2],
		["Oil, flasks of", 3, 1],
		["Rope", "", 5],
		["Tinderbox", "", 1],
		["Waterskin", "", 5],
	],
	equipright: [
		["Traveler's clothes", "", 4],
	],
	feature: "Rashemi Wanderer",
};
BackgroundFeatureList["rashemi wanderer"] = {
	description: "I spent years wandering the highlands of Rashemen, a dangerous windswept heath that's dotted with ancient obelisks enchanted to imprison Fiends and home to dragons, gnolls, and other deadly creatures. Friendships are hard to find in such an isolated land, and I've learned to keep strangers at a distance.",
	source: [["FRHoF", 35]],
	featsAdd: ["Tough"],
	descriptionFull: "You spent years wandering the highlands of Rashemen, a dangerous windswept heath that's dotted with ancient obelisks enchanted to imprison Fiends and home to dragons, gnolls, and other deadly creatures. Friendships are hard to find in such an isolated land, and you've learned to keep strangers at a distance.",
};
BackgroundList["shadowmasters exile"] = {
	regExpSearch: /^(?=.*shadowmasters)(?=.*exile).*$/i,
	name: "Shadowmasters Exile",
	source: [["FRHoF", 35]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Dexterity, Intelligence, and Charisma",
	skills: ["Acrobatics", "Stealth"],
	toolProfs: ["Thieves' Tools"],
	gold: 3,
	equipleft: [
		["Caltrops", "", 2],
		["Costume", "", 4],
		["Grappling hook", "", 4],
		["Iron spikes", 10, 0.5],
		["Mirror", "", 0.5],
		["Rope", "", 5],
		["Thieves' tools", "", 1],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Dagger", 2, 1],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Dagger"] },
	feature: "Shadowmasters Exile",
};
BackgroundFeatureList["shadowmasters exile"] = {
	description: "I trained my whole life to become a Shadowmaster, a member of the" + (typePF ? " mysterious" : "") + " thieves' guild that controls the realm of Thesk from behind the scenes. Stealth and quick reflexes were just the start of my education; I also honed my ruthlessness to keep the guild's secrets safe. But one wrong move led to my expulsion from the order. Now I must walk my own path.",
	source: [["FRHoF", 35]],
	featsAdd: ["Savage Attacker"],
	descriptionFull: "You trained your whole life to become a member of the Shadowmasters, the mysterious thieves' guild that controls the realm of Thesk from behind the scenes. Stealth and quick reflexes were just the start of your Shadowmaster education; you also needed to hone your ruthlessness to ensure the safety of the guild's secrets. But one wrong move led to your expulsion from the order. Now you must walk your own path.",
};
BackgroundList["spellfire initiate"] = {
	regExpSearch: /^(?=.*spellfire)(?=.*initiate).*$/i,
	name: "Spellfire Initiate",
	source: [["FRHoF", 36]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Constitution, Intelligence, and Charisma",
	skills: ["Arcana", "Perception"],
	toolProfs: [["A Gaming Set", 1]],
	gold: 36,
	equipleft: [
		["Gaming set (same as proficiency)", "", ""],
	],
	equipright: [
		["Traveler's clothes", "", 4],
		["Arcane focus (crystal or wand)", "", ""],
		["Pouch", 2, 1],
	],
	feature: "Spellfire Initiate",
};
BackgroundFeatureList["spellfire initiate"] = {
	description: "I bear the gift of spellfire: a rare form of magic that channels the raw power of the Weave. Wielding spellfire takes a heavy toll on the body. I've trained both mind and body to efficiently wield this sacred power.",
	source: [["FRHoF", 36]],
	featsAdd: ["Spellfire Spark"],
	descriptionFull: "You bear the gift of spellfire: a rare form of magic that channels the raw power of the Weave. Wielding spellfire takes a heavy toll on the body. You've trained both mind and body to efficiently wield this sacred power.",
};
BackgroundList["zhentarim mercenary"] = {
	regExpSearch: /^(?=.*zhentarim)(?=.*mercenary).*$/i,
	name: "Zhentarim Mercenary",
	source: [["FRHoF", 36]],
	scorestxt: "+2 to one and +1 to another -or- +1 to all three: Strength, Dexterity, and Charisma",
	skills: ["Intimidation", "Perception"],
	toolProfs: ["Forgery Kit"],
	gold: 11,
	equipleft: [
		["Forgery kit", "", 5],
		["Hooded lantern", "", 2],
		["Oil, flasks of", 3, 1],
		["String", "", ""],
		["Tinderbox", "", 1],
	],
	equipright: [
		["Fine clothes", "", 6],
		["Club", "", 2],
		["Dagger", "", 1],
		["Pouch", 2, 1],
	],
	equip1stPage: { weapons: ["Club", "Dagger"] },
	feature: "Zhentarim Mercenary",
};
BackgroundFeatureList["zhentarim mercenary"] = {
	description: "Maybe I needed the money, longed for a family, or am just good at getting the job done" + (typePF ? " by any means necessary" : "") + ". Whatever my reason, I enlisted with the Zhentarim, the most notorious mercenary guild in the Realms. Its leaders call it a family, but few families show as much dishonesty, nepotism, and corruption. I've honed my cunning, reflexes, and blade to climb its ranks.",
	source: [["FRHoF", 36]],
	featsAdd: ["Zhentarim Ruffian"],
	descriptionFull: "Maybe you needed the money. Maybe you longed for a family, no matter how dubious. Or maybe you're just good at getting the job done by any means necessary. Whatever your reason, you enlisted with the Zhentarim, the most notorious mercenary guild in the Realms. Though the Zhentarim's leaders insist the organization is more like a family than a shadowy syndicate, few families exhibit as much dishonesty, nepotism, and corruption as this one. You've honed your cunning, reflexes, and blade to climb the guild's ranks.",
};

// Feats

// Spells
SpellsList["alustriel's mooncloak"] = {
	name: "Alustriel's Mooncloak",
	classes: ["bard", "druid", "ranger", "wizard"],
	source: [["FRHoF", 142]],
	level: 5,
	school: "Abjur",
	time: "Act",
	range: "S:20-ft rad",
	components: "V,S,M\u0192",
	compMaterial: "A moonstone worth 50+ GP",
	duration: "Conc, 1 min",
	description: "I and allies in aura gain Half Cover and Cold, Lightning, and Radiant Resistance (50gp); I can end it to:",
	descriptionFull: [
		"For the duration, moonlight fills a 20-foot Emanation originating from you with Dim Light. While in that area, you and your allies have Half Cover and Resistance to Cold, Lightning, and Radiant damage.",
		"While the spell lasts, you can use one of the following options, ending the spell immediately:",
		" **\u2022 Liberation**. When you fail a saving throw to avoid or end the Frightened, Grappled, or Restrained condition, you can take a Reaction to succeed on the save instead.",
		" **\u2022 Respite**. As a Magic action, you or an ally within the area regains Hit Points equal to 4d10 plus your spellcasting ability modifier.",
	],
	dependencies: ["alustriel's mooncloak-1-end early"],
	withoutDependencies: {
		description: "Me \x26 allies Half Cover, Resist. Cold/Lightn./Rad.; end: auto-save or heal 4d10+spell mod HP (50gp)",
		descriptionShorter: "Me+allies \xBD Cover, Resist. Cold/Lightn./Rad.; end: auto-save or heal 4d10+spell mod HP (50gp)",
		dynamicDamageBonus: { multipleDmgMoments: false },
	},
};
SpellsList["alustriel's mooncloak-1-end early"] = {
	name: "A's Mooncloak: End Early",
	source: [["FRHoF", 142]],
	level: 5,
	school: "Abjur",
	time: "Re/Act",
	range: "Self/20 ft",
	components: "options",
	duration: "Instantaneous",
	description: "React: pass save if I fail vs Frightened/Grappled/Restrained; OR Act: I or ally heal 4d10+spell mod HP",
	descriptionShorter: "React: pass save if I fail vs Frighten/Grapple/Restrain; OR Act: I or ally heal 4d10+spell mod HP",
	descriptionFull: SpellsList["alustriel's mooncloak"].descriptionFull.slice(1).concat([
		"These are options of the *Alustriel's Mooncloak* spell, see the line above for its full description.",
	]),
	firstCol: "\u27a5",
};

// Tools
ToolsList["bandore"] = {
	infoname: "Bandore [65 gp]",
	name: "Bandore",
	amount: "",
	weight: 3,
	type: "musical instrument",
	source: [["FRHoF", 132]],
};
ToolsList["cittern"] = {
	infoname: "Cittern [65 gp]",
	name: "Cittern",
	amount: "",
	weight: 2,
	type: "musical instrument",
	source: [["FRHoF", 132]],
};
ToolsList["yarting"] = {
	infoname: "Yarting [40 gp]",
	name: "Yarting",
	amount: "",
	weight: 2,
	type: "musical instrument",
	source: [["FRHoF", 132]],
};

// Adventuring Gear
GearList["bright fungal cloak"] = {
	infoname: "Bright Fungal Cloak [25 gp]",
	name: "Bright fungal cloak",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};
GearList["desert clothing"] = {
	infoname: "Desert Clothing [10 gp]",
	name: "Desert clothing",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};
GearList["devil mask"] = {
	infoname: "Devil Mask [25 gp]",
	name: "Devil mask",
	amount: "",
	weight: "",
	source: [["FRHoF", 132]],
};
GearList["garb of light and shadow"] = {
	infoname: "Garb of Light and Shadow [50 gp]",
	name: "Garb of light and shadow",
	amount: "",
	weight: 6,
	source: [["FRHoF", 132]],
};
GearList["genie robe"] = {
	infoname: "Genie Robe [50 gp]",
	name: "Genie robe",
	amount: "",
	weight: 6,
	source: [["FRHoF", 132]],
};
GearList["locking spellbook"] = {
	infoname: "Locking Spellbook [35 gp]",
	name: "Locking spellbook",
	amount: "",
	weight: 3,
	source: [["FRHoF", 132]],
};
GearList["monster camouflage"] = {
	infoname: "Monster Camouflage [50 gp]",
	name: "Monster camouflage",
	amount: "",
	weight: 6,
	source: [["FRHoF", 132]],
};
GearList["warm fungal clothing"] = {
	infoname: "Warm Fungal Clothing [15 gp]",
	name: "Warm fungal clothing",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};
GearList["winter camouflage"] = {
	infoname: "Winter Camouflage [50 gp]",
	name: "Winter camouflage",
	amount: "",
	weight: 4,
	source: [["FRHoF", 132]],
};

// Magic Items

// Define the source, Forgotten Realms: Adventures in Faerûn
SourceList["FRAiF"] = {
	name: "Forgotten Realms: Adventures in Faer\xFBn",
	abbreviation: "FRAiF",
	group: "Campaign Sourcebooks",
	campaignSetting: "Forgotten Realms",
	date: "2025/11/11",
};

// Magic Items
