var iFileName = "pub_20251111_FRHoF+FRAiF.js";
RequiredSheetVersion("24.2.1");
// This file adds material from Forgotten Realms: Heroes of Faerûn and Forgotten Realms: Adventures in Faerûn to MPMB's Character Record Sheet for 5.5e

// Define the source, Forgotten Realms: Heroes of Faerûn
SourceList["FRHoF"] = {
	name: "Forgotten Realms: Heroes of Faer\xFBn",
	abbreviation: "FRHoF",
	abbreviationSpellsheet: "HF",
	group: "Campaign Sourcebooks",
	campaignSetting: "Forgotten Realms",
	url: "https://marketplace.dndbeyond.com/BB-ForgottenRealms-25/D4712000",
	date: "2025/11/11",
};

var FRHoF_functions = {
	// The `calculate` of the choices of a feat whose text uses the ability score increased by the feat:
	// fills in its abbreviation for "ABI", the DC 8 + that modifier + Prof Bonus, and that modifier after "2d6"
	abilityCalculate: function (sAbi, b2d6) {
		var sAbbr = sAbi.substring(0, 3);
		var calc = 'var abi = "' + sAbbr + '"; var mod = Number(What(abi + " Mod")); var dc = 8 + mod + Number(How("Proficiency Bonus")); event.value = event.value.replace(/ABI/g, abi).replace(/DC \\d+/, "DC " + dc)';
		if (b2d6) calc += '.replace(/2d6([+-]\\d+)?/, "2d6" + (mod > 0 ? "+" + mod : mod === 0 ? "" : mod))';
		calc += ";";
		return calc;
	},
	// Change the description array of a class feature to change to the shorter later version at another level
	changeDescriptionArray: function (newLvl, oFeature) {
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
			extraTimes: 2,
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
	subname: "Spellfire Sorcery",
	subnameShort: "Spellfire",
	source: [["FRHoF", 24]],
	fullname: "Spellfire Sorcerer",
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
	description: "Though most youths in Chondath accept their compulsory military service, I bristled at that authoritarian attempt to control my life. I forsook my nationhood and given name and worked as a freebooter on the first ship that would have me, travelling the Vilhon Reach, Though I've never sailed far from land, I " + (typePF ? "make up for it with" : "have") + " deep local connections and broad experience.",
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
	description: "Mythals are sources of great magical power that can alter the Weave or even " + (typePF ? "the nature of " : "") + "reality. Most were constructed in antiquity, and many are now damaged or dormant. As a mythalkeeper from the Dalelands, I likely first " + (typePF ? "experienced" : "saw") + " a mythal in the ruins of Myth Drannor. I roam Faer\xFBn in search of other ruined places of power to learn about mythals, or even restore" + (typePF ? " a malfunctioning" : "") + " one.",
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

// Feats - Origin
FeatsList["cult of the dragon initiate"] = {
	name: "Cult of the Dragon Initiate",
	source: [["FRHoF", 37]],
	type: "origin",
	description: function () {
		var txt = [
			"##Dragon's Tongue##. I know Draconic.",
			"##Dragon's Terror##. As a Magic action, a creature I see within 30 ft must make a DC 10 Wis save (8+Wis+Prof B) or be Frightened until my next turn ends; it's then immune for 24 h.",
			"##Inspired by Fear (1/SR)##. When I Frighten a creature, I can gain Heroic Inspiration if I lack it.",
		];
		if (typePF) {
			var DT = txt.splice(0, 1)[0];
			txt[1] += " " + DT;
		}
		return txt;
	}(),
	descriptionFull: [
		"You gain the following benefits.",
		"***Dragon's Tongue***. You know Draconic. If you already know Draconic when you select this feat, you instead learn one language of your choice from the language tables in the Player's Handbook or Chapter 2 of this book.",
		"***Dragon's Terror***. You can take a Magic action to instill terror in a creature you can see within 30 feet of yourself. The target must succeed on a Wisdom saving throw (DC 8 plus your Wisdom modifier and Proficiency Bonus) or have the Frightened condition until the end of your next turn. If the target succeeds on the save or when the effect ends for a target, the target is immune to this effect for 24 hours.",
		"***Inspired by Fear***. When you cause a creature to have the Frightened condition and you are the source of its fear, you can gain Heroic Inspiration if you lack it. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
	],
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Wis Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	languageProfs: ["Draconic"],
	extraLimitedFeatures: [{
		name: "Dragon Cult Initiate (Inspired by Fear)",
		usages: 1,
		recovery: "Short Rest",
	}],
	action: [["action", "Dragon Cult Initiate (Dragon's Terror)"]],
	removeeval: function () { RemoveFeat("Dragonscarred"); },
};
FeatsList["emerald enclave fledgling"] = {
	name: "Emerald Enclave Fledgling",
	source: [["FRHoF", 37]],
	type: "origin",
	description: [
		"##Speak with Animals##. I always have *Speak with Animals* prepared" + (typePF ? "" : " and can cast it using Int, Wis, or Cha (chosen with this feat)") + ". When I cast it as a Ritual, it lasts 8 hours.",
		"##Tag Team##. When I take the Help action, I can also switch places with a willing ally within 5 ft that isn't Incapacitated. This movement doesn't provoke Opportunity Attacks.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Speak with Animals***. You always have the *Speak with Animals* spell prepared and can cast it with any spell slots you have. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat). When you cast this spell as a Ritual, its duration is 8 hours.",
		"***Tag Team***. When you take the Help action, you can switch places with a willing ally within 5 feet of yourself as part of that same action. This movement doesn't provoke Opportunity Attacks. You can't use this benefit if the ally has the Incapacitated condition.",
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Prepared",
		spells: ["speak with animals"],
		selection: ["speak with animals"],
		firstCol: "markedbox",
	}],
	spellChanges: {
		"speak with animals": {
			duration: "10min|Rit: 8h",
			changes: "When I cast this spell as a Ritual, its duration is 8 hours.",
		},
	},
	removeeval: function () { RemoveFeat("Enclave Magic"); },
};
FeatsList["harper agent"] = {
	name: "Harper Agent",
	source: [["FRHoF", 37]],
	type: "origin",
	description: [
		"##Thieves' Cant##. I know Thieves' Cant.",
		"##Instrument Training##. I gain " + (typePF ? "a Musical Instrument proficiency." : "proficiency with a Musical Instrument of my choice."),
		"##Distracting Melody##. When I take the Help action to assist an ally's attack roll, the enemy I distract can be within 30 ft of me instead of within 5 ft, if it can see or hear me.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Thieves' Cant***. You know Thieves' Cant.",
		"***Instrument Training***. You gain proficiency with a Musical Instrument of your choice.",
		"***Distracting Melody***. When you take the Help action to assist an ally's attack roll, the enemy you're distracting can be within 30 feet of you, rather than within 5 feet of you, provided the enemy can see or hear you.",
	],
	toolProfs: [["A Musical Instrument", 1]],
	languageProfs: ["Thieves' Cant"],
	removeeval: function () { RemoveFeat("Harper Teamwork"); },
};
FeatsList["lords' alliance agent"] = {
	name: "Lords' Alliance Agent",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Inspiring Strike##. Once per turn when I score a Critical Hit" + (typePF ? "" : " against a creature") + ", I can give Heroic Inspiration to an ally " + (typePF ? "in" : "within") + " 30 ft that can see or hear me" + (typePF ? "." : " and lacks it."),
		"##Reassert Honor##. When an enemy I can see deals damage to an ally within 5 ft of me, I have Advantage on my next attack roll against that enemy before the end of my next turn.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Inspiring Strike***. Once per turn when you score a Critical Hit against a creature, you can choose an ally within 30 feet of yourself who can see or hear you and who lacks Heroic Inspiration. That ally gains Heroic Inspiration.",
		"***Reassert Honor***. When an enemy you can see deals damage to an ally of yours that is within 5 feet of you, you have Advantage on your next attack roll against that enemy before the end of your next turn.",
	],
	removeeval: function () { RemoveFeat("Lordly Resolve"); },
};
FeatsList["purple dragon rook"] = {
	name: "Purple Dragon Rook",
	source: [["FRHoF", 38]],
	type: "origin",
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Entreat***. You gain proficiency in one of the following skills: Insight, Performance, or Persuasion.",
		"***Rallying Cry***. When you roll Initiative and don't have the Incapacitated condition, you can choose a number of creatures equal to your Proficiency Bonus that you can see within 30 feet of yourself. Those creatures gain Heroic Inspiration.",
		"Once you use this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Purple Dragon Rook (Rallying Cry)",
	choicesNotInMenu: true,
	choices: ["Insight", "Performance", "Persuasion"],
	"insight": {
		description: [
			"##Entreat##. I gain proficiency in Insight.",
			"##Rallying Cry (1\xD7 per Long Rest)##. When I roll Initiative and am not Incapacitated, I can choose a number of creatures equal to my Proficiency Bonus that I can see within 30 ft. Those creatures gain Heroic Inspiration.",
		],
		skills: ["Insight"],
	},
	"performance": {
		description: [
			"##Entreat##. I gain proficiency in Performance.",
			"##Rallying Cry (1\xD7 per Long Rest)##. When I roll Initiative and am not Incapacitated, I can choose a number of creatures equal to my Proficiency Bonus that I can see within 30 ft. Those creatures gain Heroic Inspiration.",
		],
		skills: ["Performance"],
	},
	"persuasion": {
		description: [
			"##Entreat##. I gain proficiency in Persuasion.",
			"##Rallying Cry (1\xD7 per Long Rest)##. When I roll Initiative and am not Incapacitated, I can choose a number of creatures equal to my Proficiency Bonus that I can see within 30 ft. Those creatures gain Heroic Inspiration.",
		],
		skills: ["Persuasion"],
	},
};
FeatsList["spellfire spark"] = {
	name: "Spellfire Spark",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Magic Absorption##. Once per turn when I take damage from a spell or magical effect, I reduce it by 1d4, unless " + (typePF ? "" : "I'm ") + "Incapacitated.",
		"##Spellfire Flame##. I know *Sacred Flame* and can cast it using Int, Wis, or Cha (chosen with this feat). My Proficiency Bonus times per Long Rest, I can also cast it as a Bonus Action.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Magic Absorption***. Once per turn, when you take damage from a spell or magical effect, you reduce the total damage taken by 1d4. You can't use this benefit if you have the Incapacitated condition.",
		"***Spellfire Flame***. You learn the *Sacred Flame* cantrip. Intelligence, Wisdom, or Charisma is your spellcasting ability for this spell (choose when you select this feat). You can also cast this cantrip as a Bonus Action a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Spellfire Spark (Sacred Flame as Bns)",
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Sacred Flame",
		spells: ["sacred flame"],
		selection: ["sacred flame"],
	}, {
		name: "Prof/LR as Bns",
		spells: ["sacred flame"],
		selection: ["sacred flame"],
	}],
	spellChanges: {
		"sacred flame": {
			firstCol: "oncelr",
			time: "Bns",
			changes: "I can cast this cantrip as a Bonus Action a number of times equal to my Proficiency Bonus per Long Rest.",
			affectsDuplicates: "firstOnly",
		},
	},
};
FeatsList["tyro of the gauntlet"] = {
	name: "Tyro of the Gauntlet",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Stand as One##. As a Reaction when an ally within 5 ft that isn't Incapacitated is subjected to an effect that would push or pull it, I can prevent it from being pushed or pulled.",
		"##Vigilant##. When I take the Ready action, the next attack" + (typePF ? "" : " roll") + " made against me before the start of my next turn has Disadvantage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Stand as One***. When an ally within 5 feet of you is subjected to an effect that would push or pull it, you can take a Reaction to prevent that ally from being pushed or pulled. To receive this benefit, the ally can't have the Incapacitated condition.",
		"***Vigilant***. When you take the Ready action, the next attack roll made against you has Disadvantage before the start of your next turn.",
	],
	action: [["reaction", " (Stand as One)"]],
	removeeval: function () { RemoveFeat("Order's Resilience"); },
};
FeatsList["zhentarim ruffian"] = {
	name: "Zhentarim Ruffian",
	source: [["FRHoF", 38]],
	type: "origin",
	description: [
		"##Exploit Opening##. When I roll damage for an Opportunity Attack, I can roll the damage dice twice and use either roll" + (typePF ? "." : " against the target."),
		"##Family First##. If I have Heroic Inspiration when I roll Initiative, I can expend it to give myself and my allies Advantage on that Initiative roll.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Exploit Opening***. When you roll damage for an Opportunity Attack, you can roll the damage dice twice and use either roll against the target.",
		"***Family First***. If you have Heroic Inspiration when you roll Initiative, you can expend it to give yourself and your allies Advantage on that Initiative roll.",
	],
	removeeval: function () { RemoveFeat("Zhentarim Tactics"); },
};

// Feats - General
FeatsList["cold caster"] = {
	name: "Cold Caster",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: function () {
		var txt = [
			"##Cantrip##. I learn *Ray of Frost*, or another Wizard cantrip if I already know it, using the ability increased by this feat as spellcasting ability.",
			"##Frostbite##. Once per turn when I hit a creature with an attack roll and deal Cold damage, it subtracts 1d4 from the next saving throw it makes before the end of my next turn.",
		];
		return typePF ? txt : txt.reverse();
	}(),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Cantrip***. You learn the *Ray of Frost* cantrip. If you already know it, you learn a different Wizard cantrip of your choice. The spell's spellcasting ability is the ability increased by this feat.",
		"***Frostbite***. Once per turn when you hit a creature with an attack roll and deal Cold damage, you can temporarily negate the creature's defenses. The creature subtracts 1d4 from the next saving throw it makes before the end of your next turn.",
	],
	spellcastingBonus: [{
		name: "Cantrip",
		"class": "wizard",
		level: [0, 0],
		selection: ["ray of frost"],
	}],
};
FeatsList["dragonscarred"] = {
	name: "Dragonscarred",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+, Cult of the Dragon Initiate Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("cult of the dragon initiate") !== -1;
	},
	description: "Select one of the choices.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution or Charisma by 1, to a maximum of 20.",
		"***Damage Resistance***. When you gain this feat, choose Acid, Cold, Fire, Lightning, or Poison. You have Resistance to the chosen damage type.",
		"***Fearsome Power***. When you deal damage to a creature as part of the Attack or Magic action on your turn, you can use the Dragon's Terror benefit of the Cult of the Dragon Initiate feat as a Bonus Action this turn.",
	],
	scorestxt: "+1 Constitution or Charisma",
	action: [["bonus action", "Dragon's Terror (if damage dealt)"]],
	choicesNotInMenu: true,
	choices: ["Acid", "Cold", "Fire", "Lightning", "Poison"],
	"acid": {
		description: [
			"##Damage Resistance##. I have Resistance to Acid damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Acid"],
	},
	"cold": {
		description: [
			"##Damage Resistance##. I have Resistance to Cold damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Cold"],
	},
	"fire": {
		description: [
			"##Damage Resistance##. I have Resistance to Fire damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Fire"],
	},
	"lightning": {
		description: [
			"##Damage Resistance##. I have Resistance to Lightning damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Lightning"],
	},
	"poison": {
		description: [
			"##Damage Resistance##. I have Resistance to Poison damage.",
			"##Fearsome Power##. When I deal damage to a creature as part of the Attack or Magic action on my turn, I can use Dragon's Terror of my Cult of the Dragon Initiate feat as a Bonus Action this turn. [+1 Con or Cha]",
		],
		dmgres: ["Poison"],
	},
};
FeatsList["enclave magic"] = {
	name: "Enclave Magic",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+, Emerald Enclave Fledgling Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("emerald enclave fledgling") !== -1;
	},
	description: [
		"##Friend to Animals##. I have " + (typePF ? "Adv on" : "Advantage on ability") + " checks to Influence Beasts.",
		"##Two Hearts, One Mind##. I always have *Beast Sense* prepared, using the ability increased by this feat as spellcasting ability. I can cast it once per Long Rest without a spell slot, and then it doesn't require Concentration.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Friend to Animals***. You have Advantage on ability checks when taking the Influence action with Beasts.",
		"***Two Hearts, One Mind***. You always have the *Beast Sense* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. When you cast it without a spell slot using this feature, it doesn't require Concentration. You can also cast the spell using any spell slots you have of the appropriate level. The spell's spellcasting ability is the ability increased by this feat.",
	],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["beast sense"],
		selection: ["beast sense"],
		firstCol: "oncelr+markedbox",
	}],
	spellChanges: {
		"beast sense": {
			duration: "Conc, 1h | 1h",
			changes: "I can cast *Beast Sense* once per Long Rest without a spell slot and then it doesn't require Concentration.",
		},
	},
};
FeatsList["fairy trickster"] = {
	name: "Fairy Trickster",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: [
		"##Faerie Trod Trotter##. When I " + (typePF ? "Disengage" : "take the Disengage action") + " on my turn, Difficult Terrain doesn't cost me extra movement for the rest of that turn.",
		"##Flustering Strike (Prof B/LR)##. When I hit a creature with an attack, I can have it make a DC 10 Wis save (8+ABI+Prof B) or have Disadv on saves until my next turn ends.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Charisma by 1, to a maximum of 20.",
		"***Faerie Trod Trotter***. When you take the Disengage action on your turn, Difficult Terrain doesn't cost you extra movement for the rest of that turn.",
		"***Flustering Strike***. When you hit a creature with an attack roll, you can attempt to fluster the target. The target must succeed on a Wisdom saving throw (DC 8 plus the ability modifier of the score increased by this feat and your Proficiency Bonus) or have Disadvantage on saving throws until the end of your next turn.",
		"You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Fairy Trickster (Flustering Strike)",
};
FeatsList["genie magic"] = { // NOG TESTEN
	name: "Genie Magic",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "As a Magic action once per Long Rest, I can cast a level 1 Sorcerer spell of my choice that has a casting time of an action, without a spell slot and using the ability increased by this feat as spellcasting ability. From character level 11, it is cast as if using a level 2 spell slot, and from level 17 as if using a level 3 spell slot.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Wish Magic***. As a Magic action, you can cast a level 1 spell of your choice from the Sorcerer spell list that has a casting time of an action. Once you use this benefit, you can't do so again until you finish a Long Rest. The spell's spellcasting ability is the ability increased by this feat.",
		"When you reach level 11, the spell you cast with this feat is cast as though using a level 2 spell slot.",
		"When you reach level 17, the spell is cast as though using a level 3 spell slot.",
	],
	usages: 1,
	recovery: "Long Rest",
	eval: function () {
		CurrentSpells["genie magic"] = {
			name: "Genie Magic (feat)",
			list: { "class": ["sorcerer"], level: [1, 1] },
			known: { spells: 20 },
			bonus: {
				bon0: {
					name: "Either select spells",
					spells: [],
				},
				bon1: {
					name: 'or select "Full List"',
					spells: [],
				},
				bon2: {
					name: "on the bottom left",
					spells: [],
				},
			},
			typeList: 4,
			refType: "item",
			allowUpCasting: false,
			firstCol: "Lv",
		};
		SetStringifieds("spells"); CurrentUpdates.types.push("spells");
	},
	removeeval: function () {
		delete CurrentSpells["genie magic"];
	},
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				if (spName === "genie magic" && spType.indexOf("bonus") === -1) {
					spList.notspells = Object.keys(SpellsList).filter(function (spell) {
						return !/\b(Act|1 a)\b/i.test(SpellsList[spell].time);
					});
					CurrentSpells[spName].allowUpCasting = classes.totallevel >= 11;
				}
			},
			"",
		],
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spName === "genie magic") {
					spellObj.firstCol = classes.totallevel < 11 ? 1 : classes.totallevel < 17 ? 2 : 3;
				}
			},
			"",
		],
	},
};
FeatsList["harper teamwork"] = {
	name: "Harper Teamwork",
	source: [["FRHoF", 39]],
	type: "general",
	prerequisite: "Level 4+, Harper Agent Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("harper agent") !== -1;
	},
	description: [
		"##Withering Wordplay##. When I take the Help action to assist an ally" + (typePF ? " attack" : "'s attack roll against") + " an enemy, that enemy also has " + (typePF ? "Disadv" : "Disadvantage") + " on its first save before " + (typePF ? "my next turn starts." : "the start of my next turn."),
		"##Inspiring Willpower##. If I succeed on a save to end being Frightened or Paralyzed, I can also end that condition for one ally I can see within 30 ft.",
	].join(typePF ? " " : "\n"),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Charisma by 1, to a maximum of 20.",
		"***Withering Wordplay***. When you take the Help action to assist an ally's attack roll against an enemy, that enemy also has Disadvantage on the first saving throw it makes before the start of your next turn.",
		"***Inspiring Willpower***. If you succeed on a saving throw to end the Frightened or Paralyzed condition on yourself, you can choose one ally you can see within 30 feet of yourself that has the same condition. That condition immediately ends for that ally.",
	],
};
FeatsList["lordly resolve"] = {
	name: "Lordly Resolve",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+, Lords' Alliance Agent Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("lords' alliance agent") !== -1;
	},
	description: "As a Bonus Action once per Long Rest, up to " + (typePF ? "3" : "three") + " creatures within 60 ft that can see me can each use a Reaction to" + (typePF ? "" : " right themselves and") + " end being Prone, " + (typePF ? "if" : "provided") + " their Speed isn't 0. " + (typePF ? "For" : "Additionally, for") + " 1 min or until I'm Incapacitated, they can't be possessed, Charmed, or Frightened; if they already are, they have Advantage on saves against that effect.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Charisma by 1, to a maximum of 20.",
		"***Standard Bearer***. As a Bonus Action, choose up to three creatures within 60 feet of yourself that can see you. Each target can immediately take a Reaction to right itself and end the Prone condition, provided its Speed isn't 0. Additionally, you bolster the targets' resolve, which lasts for 1 minute or until you have the Incapacitated condition. While bolstered, a target can't be possessed or gain the Charmed or Frightened condition; if a target is already possessed, Charmed, or Frightened, the target has Advantage on any new saving throw against the relevant effect.",
		"Once you use this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	action: [["bonus action", ""]],
};
FeatsList["mythal touched"] = {
	name: "Mythal Touched",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: "As a Reaction once per Long Rest when a spell attack hits me or I fail a saving throw against a spell, I can roll on the Mythal-Touched Magic table to create a magical effect (see Notes page). If an effect requires a saving throw, its DC is 10 (8 + ABI modifier + Proficiency Bonus).",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Mythal Ward***. If a spell attack hits you or you fail a saving throw against a spell, you can take a Reaction to roll on the Mythal-Touched Magic table to create a magical effect. If an effect requires a saving throw, the DC equals 8 plus the modifier of the ability increased by this feat and your Proficiency Bonus.",
		"You can use this benefit a number of times equal to your Proficiency Bonus, and you regain all expended uses when you finish a Long Rest.",
		"**Mythal-Touched Magic Table**",
		[
			["1d20", "Effect"],
			["1-2", "You and each creature within 15 feet of you make a Dexterity saving throw, taking Force damage equal to 1d8 times the level of the triggering spell on a failed save or half as much damage on a successful one."],
			["3-7", "You and the triggering spell's caster form a telepathic link for 1 hour."],
			["8-10", "Gravity is reversed in a 15-foot-radius, 60-foot-tall Cylinder centered on you for 1 minute, per the *Reverse Gravity* spell."],
			["11-13", "You and the triggering spell's caster each make a Constitution saving throw. On a failed save, the creature has the Stunned condition until the end of its next turn."],
			["14-17", "You gain a +2 bonus to AC for 1 minute, potentially turning the triggering spell into a miss if it was a spell attack."],
			["18-19", "Any flammable, nonmagical object within 10 feet of the triggering spell's caster that isn't being worn or carried by another creature bursts into flame, takes 1d4 Fire damage, and is burning."],
			["20", "The triggering spell dissipates with no effect, and the action, Bonus Action, or Reaction used to cast it is wasted. If that spell was cast with a spell slot, the slot isn't expended."],
		],
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	action: [["reaction", ""]],
	toNotesPage: [{
		name: "Mythal Ward",
		useDescriptionFull: function (str) {
			return str.replace(/^[\s\S]*?Mythal Ward.*?\. /, "").replace("hits I", "hits me");
		},
	}],
};
FeatsList["order's resilience"] = {
	name: "Order's Resilience",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+, Tyro of the Gauntlet Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("tyro of the gauntlet") !== -1;
	},
	description: [
		"##Resurge##. When I have the Prone condition, I can right myself with only 5 ft of movement.",
		"##Stronger Together##. If I'm within 5 ft of an ally that isn't Incapacitated, I and that ally have Advantage on Strength saving throws. I can't use this benefit while I'm Incapacitated.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Resurge***. When you have the Prone condition, you can right yourself with only 5 feet of movement.",
		"***Stronger Together***. If you are within 5 feet of an ally that doesn't have the Incapacitated condition, you and that ally have Advantage on Strength saving throws. You can't use this benefit while you have the Incapacitated condition.",
	],
	savetxt: { text: ["Adv on Str saves if within 5 ft of ally"] },
};
FeatsList["purple dragon commandant"] = {
	name: "Purple Dragon Commandant",
	source: [["FRHoF", 40]],
	type: "general",
	prerequisite: "Level 4+, Purple Dragon Rook Feat or Martial Weapon Proficiency",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (CurrentFeats.known.indexOf("purple dragon rook") !== -1 || v.martialWeaponsProf);
	},
	description: [
		"##Last Stand##. I have Advantage on attack rolls while I'm Bloodied.",
		"##Encourage Ally##. As a Bonus Action, one ally I can see within 30 ft gains 2d6+0 (ABI mod) Temporary Hit Points. I can do this a number of times equal to my Proficiency Bonus, and regain all uses when I finish a Long Rest.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity by 1, to a maximum of 20.",
		"***Encourage Ally***. As a Bonus Action, you bolster one ally you can see within 30 feet. The ally gains Temporary Hit Points equal to 2d6 plus the modifier of the ability score increased by this feat. You can take this Bonus Action a number of times equal to your Proficiency Bonus, and you regain all uses when you finish a Long Rest.",
		"***Last Stand***. You have Advantage on attack rolls while Bloodied.",
	],
	usages: "Proficiency Bonus per ",
	usagescalc: "event.value = How('Proficiency Bonus');",
	recovery: "Long Rest",
	limfeaname: "Purple Dragon Comdt (Encourage Ally)",
	action: [["bonus action", ""]],
};
FeatsList["spellfire adept"] = {
	name: "Spellfire Adept",
	source: [["FRHoF", 41]],
	type: "general",
	prerequisite: "Level 4+, Spellfire Spark Feat or Spellcasting or Pact Magic Features",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && (CurrentFeats.known.indexOf("spellfire spark") !== -1 || v.isSpellcastingClass);
	},
	description: [
		"##Fueled Spellfire##. Once per turn when a spell I cast deals Radiant damage, I can expend up to two Hit Point Dice, roll them, and add the total to one damage roll of the spell.",
		"##Searing Spellfire##. When I make a damage roll that deals Radiant damage, it ignores Resistance to Radiant damage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 20.",
		"***Fueled Spellfire***. Once per turn, when a spell you cast deals Radiant damage, you can expend up to two Hit Point Dice, roll them, and add the total rolled to one damage roll of the spell.",
		"***Searing Spellfire***. When you make a damage roll that deals Radiant damage, it ignores Resistance to Radiant damage.",
	],
};
FeatsList["street justice"] = {
	name: "Street Justice",
	source: [["FRHoF", 41]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) {
		return v.characterLevel >= 4;
	},
	description: [
		typePF ? "##Headlock##. Allies have Adv on attacks vs a creature I Grapple." : "##Headlock##. My allies have Advantage on attack rolls against a creature Grappled by me.",
		"##Sturdy Knot##. When I bind a creature with a Chain, Manacles, or Rope, I add my Proficiency Bonus to the DC to escape or burst it.",
		"##Tough Talk##. A creature's Hostile attitude doesn't give me " + (typePF ? "Disadv" : "Disadvantage") + " on Charisma (Intimidation) checks to influence it.",
	].join(typePF ? "\n" : " "),
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Dexterity by 1, to a maximum of 20.",
		"***Headlock***. Your allies have Advantage on attack rolls against a creature Grappled by you.",
		"***Sturdy Knot***. When you use Chain, Manacles, or Rope to bind a creature, add your Proficiency Bonus to the DC to escape or burst the Chain, Manacles, or Rope.",
		"***Tough Talk***. A creature's Hostile attitude doesn't impose Disadvantage on your Charisma (Intimidation) checks to influence that creature.",
	],
};
FeatsList["zhentarim tactics"] = {
	name: "Zhentarim Tactics",
	source: [["FRHoF", 41]],
	type: "general",
	prerequisite: "Level 4+, Zhentarim Ruffian Feat",
	prereqeval: function (v) {
		return v.characterLevel >= 4 && CurrentFeats.known.indexOf("zhentarim ruffian") !== -1;
	},
	description: [
		"##Retaliate##. As a Reaction after a creature within 5 ft hits me with a melee attack, I can make an Opportunity Attack against it.",
		"##Versatile Merc##. When I finish a Long Rest, I choose a skill I'm proficient in. I have Expertise in it until I finish my next Long Rest.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity or Charisma by 1, to a maximum of 20.",
		"***Retaliate***. Immediately after a creature within 5 feet of you hits you with a melee attack, you can make an Opportunity Attack against that creature.",
		"***Versatile Merc***. When you finish a Long Rest, choose a skill in which you have proficiency. You have Expertise in that skill until you finish your next Long Rest.",
	],
	action: [["reaction", "Retaliate (after I'm hit in melee)"]],
};

// Feats - Epic Boons
FeatsList["boon of bloodshed"] = {
	name: "Boon of Bloodshed",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Killer's Fortune##. When an enemy I can see " + (typePF ? "drops to 0 HP, I have Adv on my next attack roll" : "is reduced to 0 Hit Points, I gain Advantage on the next attack roll I make") + " before the end of my next turn.",
		"##Power from Pain##. Once per turn when I make an attack roll while Bloodied, I can deal extra damage equal to my Proficiency Bonus to the target, of the attack's damage type.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Killer's Fortune***. When an enemy you can see is reduced to 0 Hit Points, you gain Advantage on the next attack roll you make before the end of your next turn.",
		"***Power from Pain***. Once per turn, when you make an attack roll while Bloodied, you can deal extra damage to the target equal to your Proficiency Bonus. The extra damage's type is the same as the attack's type.",
	],
};
FeatsList["boon of bountiful health"] = {
	name: "Boon of Bountiful Health",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Augmented Health##. When I gain Temporary Hit Points, I increase the number by 5.",
		"##Superior Recuperation##. When I spend Hit Point Dice to regain Hit Points, I can use the highest number possible for each die instead of rolling it.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Augmented Health***. When you gain Temporary Hit Points, increase the number of Temporary Hit Points you gain by 5.",
		"***Superior Recuperation***. When you spend one or more Hit Point Dice to regain Hit Points, you can instead use the highest number possible for each die.",
	],
};
FeatsList["boon of communication"] = {
	name: "Boon of Communication",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Mental Communication##. I have telepathy with a range of 120 ft.",
		"##Cunning Speaker##. I don't have Disadvantage on ability checks to influence Hostile creatures.",
		"##Gifted Interpreter##. I understand the literal meaning of any language I hear, see signed, or see written.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Cunning Speaker***. You don't have Disadvantage on ability checks to influence Hostile creatures.",
		"***Gifted Interpreter***. You understand the literal meaning of any language you hear or see signed, and you can understand the literal meaning of any written language you see.",
		"***Mental Communication***. You gain telepathy with a range of 120 feet.",
	],
	vision: [["Telepathy", 120]],
};
FeatsList["boon of desperate resilience"] = {
	name: "Boon of Desperate Resilience",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: "While I am Bloodied, I have Resistance to every damage type except Force.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Constitution by 1, to a maximum of 30.",
		"***Defense of Body and Mind***. While you are Bloodied, you have Resistance to every damage type except Force.",
	],
	dmgres: [["All -Force", "All -Force (Bloodied)"]],
};
FeatsList["boon of exquisite radiance"] = {
	name: "Boon of Exquisite Radiance",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Eternal Rest##. Creatures I reduce to 0 " + (typePF ? "HP" : "Hit Points") + " can't become Undead.",
		"##Powerful Radiance##. Once per Long Rest when I make a damage roll that deals Radiant damage, I can use the highest number possible for each damage die instead of rolling.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Eternal Rest***. Creatures you reduce to 0 Hit Points can't become Undead.",
		"***Powerful Radiance***. When you make a damage roll that deals Radiant damage, you can instead use the highest number possible for each damage die. Once you use this benefit, you can't do so again until you finish a Long Rest.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Exquisite Radiance Boon (maximize)",
};
FeatsList["boon of fluid forms"] = {
	name: "Boon of Fluid Forms",
	source: [["FRHoF", 42]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		typePF ? "##Hardy Transform##. +20 Temp HP if I gain any when I shape-shift." : "##Hardy Transformation##. When I gain Temp HP when I shape-shift, I gain +20 Temp HP.",
		"##Shapechanger (1/LR)##. As a Magic action, I can shape-shift into a Beast, Humanoid, or Monstrosity of CR 10 or lower for 1 hour, gaining Temp HP equal to its HP (+20*). It ends early if I have no Temp HP left or I return as a Magic action. See Notes" + (typePF ? "." : " page."),
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Shapechanger***. You can take a Magic action to shape-shift into a Beast, Humanoid, or Monstrosity with a Challenge Rating no higher than 10. When you shape-shift, you gain a number of Temporary Hit Points equal to the Hit Points of the form. The shape-shifting effect lasts for 1 hour, and it ends early if you have no Temporary Hit Points left or if you take a Magic action to return to your true form.",
		"Your game statistics are replaced by the stat block of the chosen form, but you retain your creature type; alignment; personality; Intelligence, Wisdom, and Charisma scores; Hit Points; Hit Point Dice; proficiencies; and ability to communicate. If you have the Spellcasting or Pact Magic feature, you retain it too. Upon shape-shifting, you determine whether your equipment drops to the ground or changes in size and shape to fit the new form while you're in it.",
		"Once you use this benefit, you can't do so again until you finish a Long Rest.",
		"***Hardy Transformation***. When you gain Temporary Hit Points when you shape-shift, increase that number of Temporary Hit Points by 20.",
	],
	usages: 1,
	recovery: "Long Rest",
	limfeaname: "Fluid Forms Boon (Shapechanger)",
	action: [["action", "Fluid Forms Boon (shape-shift/return)"]],
	toNotesPage: [{
		name: "Shapechanger",
		note: [
			"As a Magic action, I can shape-shift into a Beast, Humanoid, or Monstrosity with a Challenge Rating no higher than 10. When I shape-shift, I gain a number of Temporary Hit Points equal to the Hit Points of the form + 20 (Hardy Transformation). The shape-shifting effect lasts for 1 hour, and it ends early if I have no Temporary Hit Points left or if I take a Magic action to return to my true form.",
			"My game statistics are replaced by the stat block of the chosen form, but I retain my creature type; alignment; personality; Intelligence, Wisdom, and Charisma scores; Hit Points; Hit Point Dice; proficiencies; and ability to communicate. If I have the Spellcasting or Pact Magic feature, I retain it too. Upon shape-shifting, I determine whether my equipment drops to the ground or changes in size and shape to fit the new form while I'm in it.",
			"Once I use this benefit, I can't do so again until I finish a Long Rest.",
		],
	}],
};
FeatsList["boon of fortune's favor"] = {
	name: "Boon of Fortune's Favor",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: "When I fail a saving throw, I can reroll it and must use the new roll. Once I use this benefit, I can't do so again until the start of my next turn.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Saving Throw Reroll***. When you fail a saving throw, you can reroll it and must use the new roll. Once you use this benefit, you can't do so again until the start of your next turn.",
	],
};
FeatsList["boon of poison mastery"] = {
	name: "Boon of Poison Mastery",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Antitoxic##. I have Immunity to Poison damage and the Poisoned condition.",
		"##Perfect Poisoner##. Once per turn when I roll dice for the Poison damage a creature takes from my attack, spell, or feature, I can instead use the highest number possible for each die.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Antitoxic***. You have Immunity to Poison damage and the Poisoned condition.",
		"***Perfect Poisoner***. Once per turn, when you roll dice to determine Poison damage a creature takes from your attack, spell, or feature, you can instead use the highest number possible for each die.",
	],
	savetxt: { immune: ["Poison", "Poisoned"] },
};
FeatsList["boon of revelry"] = {
	name: "Boon of Revelry",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Inspire Dance##. I always have *Otto's Irresistible Dance* prepared and can cast it 1/LR without a spell slot. It requires no components and damage doesn't break my Concentration on it.",
		"##Sing Out##. While " + (typePF ? "Charmed by it, a creature" : "a creature is Charmed by this spell, it") + " can't cast spells with Verbal components and sings" + (typePF ? "" : " delightful") + " nonsense if it can sing.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Inspire Dance***. You always have the *Otto's Irresistible Dance* spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it that way when you finish a Long Rest. You can also cast the spell using any spell slots you have of the appropriate level.",
		"When you cast the spell, it requires no spell components, and taking damage doesn't break your Concentration on it.",
		"***Sing Out***. While a creature that failed its saving throw against your *Otto's Irresistible Dance* has the Charmed condition from that spell, it can't cast spells with Verbal components, and it sings delightful nonsense if it can sing.",
	],
	spellcastingBonus: [{
		name: "Prepared, 1/LR free",
		spells: ["otto's irresistible dance"],
		selection: ["otto's irresistible dance"],
		firstCol: "oncelr+markedbox",
	}],
	calcChanges: {
		spellAdd: [
			function (spellKey, spellObj, spName, isDuplicate, isBonusSpell) {
				if (spellKey === "otto's irresistible dance") {
					spellObj.components = "";
					spellObj.description = spellObj.description.replace("Charmed", "Charm").replace("no move", "no move/V spells").replace("vs it", "it").replace("Act repeat save", "Act to save");
					return true;
				}
			},
			"When I cast *Otto's Irresistible Dance*, it requires no spell components, and taking damage doesn't break my Concentration on it. The Charmed creature can't cast spells with Verbal components, and it sings delightful nonsense if it can sing.",
		],
	},
};
FeatsList["boon of terror"] = {
	name: "Boon of Terror",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		typePF ? "I get Frightened Immunity \x26 Intimidation proficiency+Expertise." : "##Fearless, Intimidating##. I have Frightened Immunity and Intimidation proficiency \x26 Expertise.",
		"##Flee, Fools! (1/SR)##. As a Reaction when a Frightened creature I can see starts its turn within 60 ft not behind Total Cover, I can have it make a DC 10 Wis save (8 + Cha mod + Prof " + (typePF ? "B" : "Bonus") + ") or it must spend its turn fleeing from me by its fastest means. [+1 " + (typePF ? "Cha]" : "Charisma]"),
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Charisma score by 1, to a maximum of 30.",
		"***Fearless***. You have Immunity to the Frightened condition.",
		"***Flee, Fools!***. When a creature with the Frightened condition starts its turn within 60 feet of you, you can take a Reaction to stoke its terror, provided you can see the creature and it isn't behind Total Cover. If you do so, the creature must succeed on a Wisdom saving throw (DC 8 plus your Charisma modifier and your Proficiency Bonus) or spend its turn moving away from you by the fastest available means. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
		"***Intimidating***. You gain Proficiency in the Intimidation skill if you don't already have it. You also gain Expertise in Intimidation.",
	],
	calculate: "var dc = 8 + Number(How('Proficiency Bonus')) + Number(What('Cha Mod')); event.value = event.value.replace(/DC \\d+/, 'DC ' + dc);",
	usages: 1,
	recovery: "Short Rest",
	limfeaname: "Boon of Terror (Flee, Fools!)",
	skills: [["Intimidation", "full"]],
	savetxt: { immune: ["Frightened"] },
	action: [["reaction", ""]],
	scores: [0, 0, 0, 0, 0, 1],
	scoresMaxLimited: [0, 0, 0, 0, 0, 30],
};
FeatsList["boon of the bright sun"] = {
	name: "Boon of the Bright Sun",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Daylight Presence##. As a Bonus Action, I radiate a 30-ft Emanation of Bright sunlight, until I dismiss it (no action), die, or am Incapacitated. It dispels any spell's *Darkness* it overlaps.",
		"##Fortifying Light##. While " + (typePF ? "it's" : "my Daylight Presence is") + " active, at the start of each of my turns, allies I can see in it and I gain 10 " + (typePF ? "Temp HP." : "Temporary Hit Points."),
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Constitution, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Daylight Presence***. As a Bonus Action, you radiate a 30-foot Emanation of Bright Light that is sunlight. If any of the Emanation's area overlaps with an area of *Darkness* created by a spell, that spell is dispelled. The Emanation lasts until you dismiss it (no action required), die, or have the Incapacitated condition.",
		"***Fortifying Light***. When your Daylight Presence is active, at the start of each of your turns, you and allies you can see in your Daylight Presence gain 10 Temporary Hit Points.",
	],
	action: [["bonus action", " (Daylight Presence)"]],
};
FeatsList["boon of the furious storm"] = {
	name: "Boon of the Furious Storm",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+; Spellcasting or Pact Magic Feature",
	prereqeval: function (v) {
		return v.characterLevel >= 19 && v.isSpellcastingClass;
	},
	description: [
		"##Eye of the Storm##. I have Resistance to Lightning and Thunder damage, and Immunity to them while I'm Bloodied.",
		"##Storm's Strength##. Creatures have Disadvantage on saving throws against my spells that deal Lightning or Thunder damage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma by 1, to a maximum of 30.",
		"***Eye of the Storm***. You have Resistance to Lightning and Thunder damage. While you are Bloodied, you have Immunity to Lightning and Thunder damage.",
		"***Storm's Strength***. Creatures have Disadvantage on saving throws against your spells that deal Lightning or Thunder damage.",
	],
	dmgres: ["Lightning", "Thunder"],
	savetxt: { immune: ["Lightning (Bloodied)", "Thunder (Bloodied)"] },
};
FeatsList["boon of the soul drinker"] = {
	name: "Boon of the Soul Drinker",
	source: [["FRHoF", 43]],
	type: "epic boon",
	prerequisite: "Level 19+",
	prereqeval: function (v) {
		return v.characterLevel >= 19;
	},
	description: [
		"##Siphon Life##. As a Reaction when an enemy within 120 ft of me is reduced to 0 Hit Points, I can regain 50 Hit Points. Once I use this benefit, I can't use it again until I finish a Short Rest.",
		"##Grave Resistance##. I have Resistance to Cold and Necrotic damage.",
	],
	descriptionFull: [
		"You gain the following benefits.",
		"***Ability Score Increase***. Increase one ability score of your choice by 1, to a maximum of 30.",
		"***Grave Resistance***. You have Resistance to Cold damage and Necrotic damage.",
		"***Siphon Life***. When an enemy within 120 feet of you is reduced to 0 Hit Points, you can take a Reaction to regain 50 Hit Points. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
	],
	usages: 1,
	recovery: "Short Rest",
	limfeaname: "Soul Drinker Boon (Siphon Life)",
	dmgres: ["Cold", "Necrotic"],
	action: [["reaction", ""]],
};

[ // Add ability score choices to the feats
	// General Feats
	{ key: "cold caster", abilities: ["Intelligence", "Wisdom", "Charisma"], bSpellcastingAbility: true },
	{ key: "enclave magic", abilities: ["Intelligence", "Wisdom", "Charisma"], bSpellcastingAbility: true },
	{ key: "fairy trickster", abilities: ["Dexterity", "Charisma"], bAbilityCalculate: true, bAddDescriptionAbbreviations: !typePF },
	{ key: "genie magic", abilities: ["Intelligence", "Wisdom", "Charisma"], bSpellcastingAbility: true },
	{ key: "harper teamwork", abilities: ["Dexterity", "Charisma"], bAddDescriptionAbbreviations: typePF },
	{ key: "lordly resolve", abilities: ["Strength", "Charisma"], bAddDescriptionAbbreviations: true },
	{ key: "mythal touched", abilities: ["Intelligence", "Wisdom", "Charisma"], bAbilityCalculate: true },
	{ key: "order's resilience", abilities: ["Strength", "Wisdom", "Charisma"], bAddDescriptionAbbreviations: typePF },
	{ key: "purple dragon commandant", abilities: ["Strength", "Dexterity"], bAbilityCalculate: true, bAbilityCalculate2d6: true },
	{ key: "spellfire adept", abilities: ["Intelligence", "Wisdom", "Charisma"], bAddDescriptionAbbreviations: typePF },
	{ key: "street justice", abilities: ["Strength", "Dexterity"] },
	{ key: "zhentarim tactics", abilities: ["Dexterity", "Charisma"] },
	// Epic Boons
	{ key: "boon of bloodshed", iScoresMaximum: 30, bAddDescriptionAbbreviations: true },
	{ key: "boon of bountiful health", iScoresMaximum: 30 },
	{ key: "boon of communication", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30 },
	{ key: "boon of desperate resilience", abilities: ["Strength", "Constitution"], iScoresMaximum: 30 },
	{ key: "boon of exquisite radiance", iScoresMaximum: 30 },
	{ key: "boon of fluid forms", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30, bAddDescriptionAbbreviations: true },
	{ key: "boon of fortune's favor", iScoresMaximum: 30 },
	{ key: "boon of poison mastery", iScoresMaximum: 30, bAddDescriptionAbbreviations: typePF },
	{ key: "boon of revelry", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30, bAddDescriptionAbbreviations: typePF },
	{ key: "boon of the bright sun", abilities: ["Constitution", "Wisdom", "Charisma"], iScoresMaximum: 30, bAddDescriptionAbbreviations: typePF },
	{ key: "boon of the furious storm", abilities: ["Intelligence", "Wisdom", "Charisma"], iScoresMaximum: 30 },
	{ key: "boon of the soul drinker", iScoresMaximum: 30 },
].forEach(function (entry) {
	if (entry.bAddNameAbbreviations === undefined) entry.bAddNameAbbreviations = typePF;
	var oFeat = FeatsList[entry.key];
	addAbilityScoreChoicesToFeat(oFeat, entry.abilities, entry.iScoresMaximum, entry.bAddNameAbbreviations, entry.bAddDescriptionAbbreviations);
	// The feat's spellcasting ability, or a number in its text, depends on the ability score it increases
	if ((!entry.bSpellcastingAbility && !entry.bAbilityCalculate) || !oFeat.choices) return;
	for (var i = 0; i < oFeat.choices.length; i++) {
		var sAbi = oFeat.choices[i];
		var sAbiLC = sAbi.toLowerCase();
		var oChoice = oFeat[sAbiLC];
		if (entry.bSpellcastingAbility) {
			oChoice.spellcastingAbility = AbilityScores[sAbiLC].index + 1;
			oChoice.description = oChoice.description.replace("the ability increased by this feat", sAbi);
		}
		if (entry.bAbilityCalculate) oChoice.calculate = FRHoF_functions.abilityCalculate(sAbi, entry.bAbilityCalculate2d6);
	}
});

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
		" \u2022 **Liberation**. When you fail a saving throw to avoid or end the Frightened, Grappled, or Restrained condition, you can take a Reaction to succeed on the save instead.",
		" \u2022 **Respite**. As a Magic action, you or an ally within the area regains Hit Points equal to 4d10 plus your spellcasting ability modifier.",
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
	components: "option",
	duration: "Instantaneous",
	description: "React: pass save if I fail vs Frightened/Grappled/Restrained; OR Act: I or ally heal 4d10+spell mod HP",
	descriptionShorter: "React: pass save if I fail vs Frighten/Grapple/Restrain; OR Act: I or ally heal 4d10+spell mod HP",
	descriptionFull: SpellsList["alustriel's mooncloak"].descriptionFull.slice(1).concat([
		"These are options of the *Alustriel's Mooncloak* spell, see the line above for its full description.",
	]),
	firstCol: "\u27a5",
};
SpellsList["backlash"] = {
	name: "Backlash",
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	source: [["FRHoF", 142]],
	level: 4,
	school: "Abjur",
	time: "React",
	timeFull: "Reaction, which you take in response to taking damage",
	range: "60 ft",
	components: "V",
	duration: "Instantaneous",
	save: "Con",
	description: "Reduce dmg by 4d6+1d6/SL+spell mod; attacker in range 4d6+1d6/SL Force dmg, save half",
	descriptionFull: [
		"You ward yourself against destructive energy, reducing the damage taken by 4d6 plus your spellcasting ability modifier.",
		"If the triggering damage was from a creature within range, you can force the creature to make a Constitution saving throw. The creature takes 4d6 Force damage on a failed save or half as much damage on a successful one.",
		UsingHigherLvl + "The damage reduction and Force damage from this spell both increase by 1d6 for every spell slot level above 4.",
	],
};
SpellsList["blade of disaster"] = {
	name: "Blade of Disaster",
	classes: ["sorcerer", "warlock", "wizard"],
	source: [["FRHoF", 143]],
	level: 9,
	school: "Conj",
	time: "Bns",
	range: "60 ft",
	components: "V,S",
	duration: "Conc, 1 min",
	description: "Create weapon; 2 melee spell atks 10d6 Force dmg; crit on 18+; Bns to move 60 ft and do 2 atks",
	descriptionFull: [
		"You create a 3-foot-long blade-shaped planar rift that lasts for the duration. The rift appears within range in a space of your choice, and you can immediately make up to two melee spell attacks, each one against a creature or object within 5 feet of the rift. On a hit, the target takes 10d6 Force damage. This attack scores a Critical Hit if the number on the d20 is 18 or higher.",
		"As a Bonus Action on your later turns, you can move the rift up to 60 feet and repeat the two attacks against a creature or an object within 5 feet of it. You can direct the attacks at the same target or at different ones.",
		"The blade can harmlessly pass through any barrier, including ones created by spells like *Wall of Force*.",
	],
};
SpellsList["cacophonic shield"] = {
	name: "Cacophonic Shield",
	classes: ["bard", "sorcerer", "wizard"],
	source: [["FRHoF", 143]],
	level: 3,
	school: "Evoc",
	time: "Act",
	range: "S:10-ft rad",
	components: "V,S",
	duration: "Conc, 10 min",
	save: "Con",
	description: "Cast/enter/end any 3d6+1d6/SL Thunder dmg, Deaf; save half only; I " + (typePF ? "Thunder" : "Thndr") + " Res.; rngd atks Dis vs me",
	descriptionShorter: "Cast/enter/end 3d6+1d6/SL Thunder dmg, Deaf; save \xBD only; I " + (typePF ? "Thunder" : "Thndr") + " Res.; rngd Dis vs me",
	descriptionFull: [
		"Thunderous reverberations fill a 10-foot Emanation originating from you for the duration. Whenever the Emanation enters a creature's space and whenever a creature enters the Emanation or ends its turn there, the creature makes a Constitution saving throw. On a failed save, the creature takes 3d6 Thunder damage and has the Deafened condition until the start of your next turn. On a successful save, the creature takes half as much damage only. A creature makes this save only once per turn. When you cast this spell, you can designate creatures to be unaffected by it.",
		"In addition, you have Resistance to Thunder damage, and ranged attack rolls against you are made with Disadvantage.",
		UsingHigherLvl + "The damage increases by 1d6 for each spell slot level above 3.",
	],
};
SpellsList["conjure constructs"] = {
	name: "Conjure Constructs",
	classes: ["wizard"],
	source: [["FRHoF", 143]],
	reqLoS: true,
	level: 3,
	school: "Conj",
	time: "Act",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A brass cog",
	duration: "Conc, 10 min",
	description: "Medium spirit group; I move it 30 ft/rnd; at cast or Action: command it to target 1 crea/obj in 5 ft to:",
	descriptionFull: [
		"You conjure a group of intangible, orderly spirits that appear as a Medium group of modrons or other Constructs in an unoccupied space you can see within range. The spirits last for the duration. When you cast this spell and as a Magic action on subsequent turns, you can command the spirits to target one creature or object you can see within 5 feet of the spirits and create one of the following effects:",
		" \u2022 **Clockwork Force**. The target makes a Dexterity saving throw, taking 3d6 Force damage on a failed save or half as much damage on a successful one.",
		" \u2022 **Orderly Ward**. The target gains Temporary Hit Points equal to 1d6 plus your spellcasting ability modifier.",
		"When you move on your turn, you can also move the spirits up to 30 feet to an unoccupied space you can see.",
		UsingHigherLvl + "The damage and Temporary Hit Points both increase by 1d6 for each spell slot level above 3.",
	],
	dependencies: ["conjure constructs-1-effects"],
	withoutDependencies: {
		save: "Dex",
		description: "Cast/Act: 1 crea/obj in 1,5m 3d6 Force dmg (save \xBD), or 1d6+spell mod THP; move 9m/rnd; +d6/SL",
		descriptionShorter: "Act/cast: 1 in 5ft 3d6 Force dmg (save \xBD), or 1d6+spell mod THP; move 30ft/rnd; +d6/SL",
	},
};
SpellsList["conjure constructs-1-effects"] = {
	name: "Conj. Constructs: Effects",
	source: [["FRHoF", 143]],
	reqLoS: true,
	level: 3,
	school: "Conj",
	time: "Act",
	range: "5 ft",
	components: "option",
	duration: "Instantaneous",
	save: "Dex",
	description: "1 crea/obj; 3d6+1d6/SL Force dmg, save halves, -OR- gains 1d6+1d6/SL+spell ability mod Temp HP",
	descriptionFull: SpellsList["conjure constructs"].descriptionFull,
	dynamicDamageBonus: { multipleDmgMoments: true },
	firstCol: "\u27a5",
};
SpellsList["death armor"] = {
	name: "Death Armor",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 143]],
	level: 2,
	school: "Necro",
	time: "Act",
	range: "Touch",
	components: "V,S,M\u2020",
	compMaterial: "An onyx worth 50+ GP, which the spell consumes",
	duration: "1 h",
	description: "1 crea; Adv on Death Saves; 1/turn if hit in melee, 2d4 Necrotic dmg to attacker in 5 ft (50gp cons)",
	descriptionShorter: "Adv on Death Saves; 1/turn if hit in melee, 2d4 Necrotic dmg to atker in 5 ft (50gp cons)",
	descriptionFull: "For the duration, an inky aura surrounds one creature you touch. The target has Advantage on Death Saving Throws, and once per turn, when a creature within 5 feet of the target hits it with a melee attack roll, the attacker takes 2d4 Necrotic damage.",
};
SpellsList["deryan's helpful homunculi"] = {
	name: "Deryan's Helpful Homunculi",
	nameShort: "Deryan's Homunculi",
	classes: ["cleric", "wizard"],
	source: [["FRHoF", 143]],
	ritual: true,
	level: 2,
	school: "Conj",
	time: "Act",
	range: "Self",
	components: "V,S,M\u2020",
	compMaterial: "Powdered gemstones worth 100+ GP, which the spell consumes, and one set of Artisan's Tools with which you have proficiency",
	duration: "8 h",
	description: "Intangible spirits; prof in Arcana and Artisan's Tools set; halve crafting time by assisting (100gp cons)",
	descriptionFull: [
		"You summon a group of helpful spirits, which lasts for the duration. The spirits appear as homunculi or as another Construct of your choice but are intangible and invulnerable, and they are considered to have proficiency in the Arcana skill and with the set of Artisan's Tools used in the spell's casting.",
		"If you are crafting an item, the spirits function as a single assistant for your crafting, halving the crafting time.",
	],
};
SpellsList["dirge"] = {
	name: "Dirge",
	classes: ["bard", "cleric"],
	source: [["FRHoF", 144]],
	level: 6,
	school: "Ench",
	time: "Act",
	range: "S:60-ft rad",
	components: "V",
	duration: "Conc, 1 min",
	save: "Con",
	description: "Undesignated can't heal \x26 at cast/enter/end 3d10 Necrotic dmg \x26 Prone; save \xBD, not prone, \xBD Speed",
	descriptionShorter: "Any crea can't heal \x26 cast/enter/end 3d10 Necrotic dmg \x26 Prone; save \xBD, not prone, \xBD Spd",
	descriptionFull: [
		"Deathly power fills a 60-foot Emanation originating from you for the duration.",
		"When you cast this spell, you can designate creatures to be unaffected by it. Any other creature can't regain Hit Points while in the Emanation. Whenever the Emanation enters a creature's space and whenever a creature enters the Emanation or ends its turn there, the creature makes a Constitution saving throw. On a failed save, the creature takes 3d10 Necrotic damage and has the Prone condition. On a successful save, the creature takes half as much damage and its Speed is halved. A creature makes this save only once per turn.",
		"***Casting as a Circle Spell***. Casting this as a Circle spell requires a minimum of two secondary casters. If the spell is cast as a Circle spell, its duration becomes Concentration, up to 10 minutes.",
		"A creature that fails its save against the spell's effect also gains 1 Exhaustion level. While the creature has Exhaustion levels, finishing a Long Rest neither restores lost Hit Points nor reduces the creature's Exhaustion level.",
		"When the spell is cast, each secondary caster must expend a level 4+ spell slot; otherwise, the spell fails.",
	],
	circleSpell: ["dirge-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["dirge-1-circle spell"] = {
	name: "Dirge cast as Circle Spell",
	nameShort: "Dirge (circle)",
	source: [["FRHoF", 144]],
	level: 6,
	school: "Ench",
	time: "Act",
	range: "S:60-ft rad",
	components: "SS 4+",
	compMaterial: "Verbal and each secondary caster must expend a level 4+ spell slot",
	duration: "Conc, 10 min",
	description: "2+ extra casters use SS 4+; failed save also +1 Exhaustion level and LR restores no HP or Exhaustion",
	descriptionFull: [
		"This only applies when the *Dirge* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["dirge"].descriptionFull.slice(2)),
	firstCol: "\u27a5",
};
SpellsList["doomtide"] = {
	name: "Doomtide",
	classes: ["bard", "cleric", "warlock"],
	source: [["FRHoF", 144]],
	level: 4,
	school: "Conj",
	time: "Act",
	range: "120 ft",
	components: "V,S,M",
	compMaterial: "Soot and a dried eel",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "20ft rad Darkness 10ft/rnd; cast/enter/end 5d6 Psychic dmg \x26 -d6 saves till its next EoT; save \xBD only",
	descriptionShorter: "20ft rad Darkness 10ft/rnd; cast/enter/end 5d6 Psychic dmg, -d6 save till EoT; save \xBD only",
	descriptionFull: [
		"You create a 20-foot-radius Sphere of inky fog within range. The fog is magical Darkness and lasts for the duration or until a strong wind (such as the one created by the *Gust of Wind* spell) disperses it, ending the spell.",
		"Each creature in the Sphere when it appears makes a Wisdom saving throw. On a failed save, a creature takes 5d6 Psychic damage and subtracts 1d6 from its saving throws until the end of its next turn. On a successful save, a creature takes half as much damage only. A creature also makes this save when the Sphere moves into its space, when it enters the Sphere, or when it ends its turn inside the Sphere. A creature makes this save only once per turn.",
		"The Sphere moves 10 feet away from you at the start of each of your turns.",
		"***Casting as a Circle Spell***. Casting this as a Circle spell requires a minimum of five secondary casters. In addition to the spell's usual components, you must provide a special component (a string of three black pearls from Pandemonium), which the spell consumes. The spell's range increases to 1 mile, and its duration increases to until dispelled (no Concentration required). The spell ends early if any caster who participated in this casting contributes to another casting of *Doomtide* as a Circle spell.",
		"When the spell is cast, each secondary caster must expend a level 3+ spell slot; otherwise, the spell fails.",
	],
	circleSpell: ["doomtide-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["doomtide-1-circle spell"] = {
	name: "Doomtide cast as Circle Spell",
	nameShort: "Doomtide (circle)",
	source: [["FRHoF", 144]],
	level: 4,
	school: "Conj",
	time: "Act",
	range: "1 mile",
	components: "M\u2020SS3" + (typePF ? "" : "+"),
	compMaterial: "Verbal, Somatic, Material (soot and a dried eel), Material (a string of three black pearls from Pandemonium which the spell consumes), and each secondary caster must expend a level 3+ spell slot",
	duration: "Till dispelled",
	description: "5+ extra casters use SS 3+; ends if any caster casts again as circle spell (3 Pandemonium pearls cons)",
	descriptionFull: [
		"This only applies when the *Doomtide* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["doomtide"].descriptionFull.slice(3)),
	firstCol: "\u27a5",
};
SpellsList["elminster's effulgent spheres"] = {
	name: "Elminster's Effulgent Spheres",
	nameShort: "Elminster's Eff. Spheres",
	classes: ["druid", "sorcerer", "wizard"],
	source: [["FRHoF", 144]],
	level: 6,
	school: "Evoc",
	time: "Act",
	range: "Self",
	components: "V,S,M\u0192",
	compMaterial: "An opal worth 1,000 GP+",
	duration: "1 h",
	description: "6+1/SL spheres, each 1 React or Bns; elemental dmg is Acid, Cold, Fire, Lightning, or Thunder (1k gp)",
	descriptionFull: [
		"Six chromatic spheres orbit you for the duration.",
		"While the spheres are present, you can expend spheres to create the following effects:",
		" \u2022 **Absorb Energy**. When you take Acid, Cold, Fire, Lightning, or Thunder damage, you can take a Reaction to expend one sphere and give yourself Resistance to the triggering damage type until the start of your next turn.",
		" \u2022 **Energy Blast**. As a Bonus Action, you send one sphere hurtling toward a target within 120 feet of yourself. Make a ranged spell attack. On a hit, the target takes 3d6 Acid, Cold, Fire, Lightning, or Thunder damage (your choice). Regardless of whether you hit, the sphere is expended.",
		"The spell ends early if you have no more spheres remaining.",
		UsingHigherLvl + "The number of spheres increases by 1 for every spell slot level above 6.",
	],
	dependencies: ["elminster's effulgent spheres-1-effects"],
	withoutDependencies: {
		description: "6+1/SL spheres; React: Resist. Acid/Cold/Fire/Lightn./Thunder; Bns: spell atk 3d6 elem. dmg (1k gp)",
		descriptionShorter: "6+1/SL spheres; React: Resist. elem. dmg; Bns: 120-ft spell atk 3d6 elem. dmg (1k gp)",
		multipleDmgTypes: {
			dmgTypes: ["acid", "cold", "fire", "lightning", "thunder"],
			inDescriptionAs: "elem\\.",
		},
	},
};
SpellsList["elminster's effulgent spheres-1-effects"] = {
	name: "Elminster's Effulgent Spheres: Effects",
	nameShort: "E's Eff. Spheres: Effects",
	source: [["FRHoF", 144]],
	level: 6,
	school: "Evoc",
	time: "Re/Bns",
	range: "Self/120 ft",
	components: "option",
	duration: "SoT/instant",
	description: "React after elemental dmg: Resistance till SoT; Bns: 120 ft spell attack for 3d6 elemental dmg",
	descriptionFull: SpellsList["elminster's effulgent spheres"].descriptionFull,
	multipleDmgTypes: {
		dmgTypes: ["acid", "cold", "fire", "lightning", "thunder"],
		inDescriptionAs: "elemental|elem\\.",
	},
};
SpellsList["elminster's elusion"] = {
	name: "Elminster's Elusion",
	classes: ["wizard"],
	source: [["FRHoF", 144]],
	level: 2,
	school: "Abjur",
	time: "Bns",
	range: "Self",
	components: "V,S",
	duration: "Conc, 10 min",
	description: "I have Adv on saves vs spells and magical effects; no dmg instead of half on a successful save vs them",
	descriptionFull: "Arcane wards protect you against magic for the duration. You have Advantage on saving throws against spells and magical effects. Additionally, if you succeed on a saving throw against a spell or magical effect and would normally take half as much damage, you instead take no damage.",
};
SpellsList["holy star of mystra"] = {
	name: "Holy Star of Mystra",
	classes: ["cleric", "wizard"],
	source: [["FRHoF", 145]],
	level: 8,
	school: "Evoc",
	time: "Bns",
	range: "Self",
	components: "V,S",
	duration: "Conc, 1 min",
	description: "\xBE Cover; cast/Bns: 120 ft atk 4d10+spell mod Force/Rad. dmg; React if save vs 1-target lvl\u22647: reflect",
	descriptionShorter: "\xBE Cover; cast/Bns: 120ft atk 4d10+spell mod Force/Rad. dmg; React if save vs lvl\u22647: reflect",
	descriptionFull: [
		"You create a glowing mote of energy that hovers above you for the duration. The mote sheds Bright Light in a 5-foot radius and Dim Light for an additional 5 feet.",
		"When you cast this spell and as a Bonus Action on later turns, you can unleash a shining bolt from the mote, targeting one creature within 120 feet of yourself. Make a ranged spell attack. On a hit, the target takes Force or Radiant damage (your choice) equal to 4d10 plus your spellcasting ability modifier.",
		"In addition, while the mote is present, you have Three-Quarters Cover, and if you succeed on a saving throw against a spell of level 7 or lower that targeted only you and didn't create an area of effect, you can take a Reaction to deflect that spell back at the spell's caster; the caster makes a saving throw against that spell using that caster's own spell save DC.",
	],
	dynamicDamageBonus: {
		multipleDmgTypes: {
			dmgTypes: ["force", "radiant"],
			inDescriptionAs: "Force/Rad\\.",
		},
	},
};
SpellsList["laeral's silver lance"] = {
	name: "Laeral's Silver Lance",
	classes: ["cleric", "sorcerer", "wizard"],
	source: [["FRHoF", 145]],
	level: 3,
	school: "Evoc",
	time: "Act",
	range: "S:120-ft line",
	components: "V,S,M\u0192",
	compMaterial: "A silver pin worth 250+ GP",
	duration: "Instantaneous",
	save: "Str",
	description: "120-ft long, 5-ft wide Line chosen crea 3d10+1d10/SL Force dmg \x26 Prone; save half only (250gp)",
	descriptionShorter: "5-ft wide Line chosen crea 3d10+1d10/SL Force dmg \x26 Prone; save half only (250gp)",
	descriptionFull: [
		"Silver energy bursts out from you in a 120-foot-long, 5-foot-wide Line. Each creature of your choice in the Line makes a Strength saving throw. On a failed save, a creature takes 3d10 Force damage and has the Prone condition. On a successful save, a creature takes half as much damage only.",
		UsingHigherLvl + "The damage increases by 1d10 for every spell slot level above 3.",
	],
};
SpellsList["simbul's synostodweomer"] = {
	name: "Simbul's Synostodweomer",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 145]],
	level: 7,
	school: "Trans",
	time: "Act",
	range: "Touch",
	components: "V,S",
	duration: "1 h",
	description: "1 crea; when it casts with spell slot, it can expend slot level or less HD to heal roll+my spell mod HP",
	descriptionFull: "You imbue one creature you touch with magical healing energy for the duration. Whenever the target casts a spell using a spell slot, the target can immediately roll a number of unexpended Hit Point Dice equal to the spell slot's level and regain Hit Points equal to the roll's total plus your spellcasting ability modifier; those dice are then expended.",
};
SpellsList["songal's elemental suffusion"] = {
	name: "Songal's Elemental Suffusion",
	nameShort: "Songal's Elem. Suffusion",
	classes: ["druid", "sorcerer", "wizard"],
	source: [["FRHoF", 145]],
	level: 5,
	school: "Trans",
	time: "Act",
	range: "Self",
	components: "V,S,M\u0192",
	compMaterial: "A pearl worth 100+ GP",
	duration: "Conc, 1 min",
	save: "Dex",
	description: "Resist. 1 elem. type; Fly 30 ft, hover; cast/SoT 15-ft rad 2d6 elem. dmg \x26 Prone, save half only (100gp)",
	descriptionShorter: "Resist. 1 elem.; Fly 30 ft; cast/SoT 15-ft rad 2d6 elem. dmg \x26 Prone, save \xBD only (100gp)",
	descriptionFull: [
		"You imbue yourself with the elemental power of genies. You gain the following benefits until the spell ends:",
		" \u2022 **Elemental Immunity**. When you cast this spell, choose one of the following damage types: Acid, Cold, Fire, Lightning, or Thunder. You have Resistance to the chosen damage type.",
		" \u2022 **Elemental Pulse**. When you cast this spell and at the start of each of your subsequent turns, you release a burst of elemental energy in a 15-foot Emanation originating from yourself. Each creature of your choice in that area makes a Dexterity saving throw. On a failed save, a creature takes 2d6 Acid, Cold, Fire, Lightning, or Thunder damage (your choice) and has the Prone condition. On a successful save, a creature takes half as much damage only.",
		" \u2022 **Flight**. You gain a Fly Speed of 30 feet and can hover.",
		"***Casting as a Circle Spell***. If the spell is cast as a Circle spell, its casting time increases to 1 minute, and its duration increases to Concentration, up to 10 minutes. For each secondary caster who participates in the casting, you can choose one additional creature, to a maximum of nine additional creatures. The chosen creatures also gain the benefits of the spell for its duration.",
		"When the spell is cast, each secondary caster must expend a level 2+ spell slot; otherwise, the spell fails.",
	],
	dynamicDamageBonus: {
		multipleDmgTypes: {
			dmgTypes: ["acid", "cold", "fire", "lightning", "thunder"],
			inDescriptionAs: "elem\\.",
		},
	},
	circleSpell: ["songal's elemental suffusion-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["songal's elemental suffusion-1-circle spell"] = {
	name: "Songal's Elemental Suffusion cast as Circle Spell",
	nameShort: "S's Elem Suffusion (circle)",
	source: [["FRHoF", 145]],
	level: 5,
	school: "Trans",
	time: "1 min",
	range: "Self",
	components: "SS 2+",
	compMaterial: "Verbal, Somatic, Material (a pearl worth 100+ GP), and each secondary caster must expend a level 2+ spell slot",
	duration: "Conc, 10 min",
	description: "Effects me + 1 crea per extra caster, who use SS 2+; elem. is Acid, Cold, Fire, Lightning, or Thunder",
	descriptionFull: [
		"This only applies when the *Songal's Elemental Suffusion* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["songal's elemental suffusion"].descriptionFull.slice(4)),
	firstCol: "\u27a5",
};
SpellsList["spellfire flare"] = {
	name: "Spellfire Flare",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 146]],
	level: 1,
	school: "Evoc",
	time: "Act",
	range: "60 ft",
	components: "V,S",
	duration: "Instantaneous",
	description: "1+1/SL spell attack for each 2d10 Radiant damage; ignores 1/2 and 3/4 Cover; 1 target per attack",
	descriptionFull: [
		"You unleash a blast of brilliant fire. Make a ranged spell attack against a target within range; a target gains no benefit from Half Cover or Three-Quarters Cover for this attack roll. On a hit, the target takes 2d10 Radiant damage.",
		UsingHigherLvl + "You create an additional blast for each spell slot level above 1. You can direct the blasts at the same target or at different ones. Make a separate attack roll for each blast.",
	],
	dynamicDamageBonus: { multipleDmgMoments: true },
};
SpellsList["spellfire storm"] = {
	name: "Spellfire Storm",
	classes: ["sorcerer", "wizard"],
	source: [["FRHoF", 146]],
	level: 4,
	school: "Evoc",
	time: "Act",
	range: "60 ft",
	components: "V,S",
	duration: "Conc, 1 min",
	save: "Con",
	description: "20-ft rad/high Cyl. cast/enter/end 4d10+1d10/SL Radiant dmg, save \xBD; cast in: save or fails, keep SS",
	descriptionShorter: "20-ft rad/high Cyl. cast/enter/end 4d10+1d10/SL Radiant dmg, save \xBD; cast in: save or fail",
	descriptionFull: [
		"You conjure a pillar of spellfire in a 20-foot-radius, 20-foot-high Cylinder centered on a point within range. The area of the Cylinder is Bright Light, and each creature in it when it appears makes a Constitution saving throw, taking 4d10 Radiant damage on a failed save or half as much damage on a successful one. A creature also makes this save when it enters the spell's area for the first time on a turn or ends its turn there. A creature makes this save only once per turn.",
		"In addition, whenever a creature in the Cylinder casts a spell, that creature makes a Constitution saving throw. On a failed save, the spell dissipates with no effect, and the action, Bonus Action, or Reaction used to cast it is wasted. If that spell was cast with a spell slot, the slot isn't expended.",
		"When you cast this spell, you can designate creatures to be unaffected by it.",
		UsingHigherLvl + "The damage increases by 1d10 for every spell slot level above 4.",
		"***Casting as a Circle Spell***. In addition to the spell's usual components, you must provide a special component (a blue star sapphire worth 25,000+ GP), which the spell consumes. The spell's range increases to 1 mile, and it no longer requires Concentration. When the spell is cast, each secondary caster must expend a level 3+ spell slot; otherwise, the spell fails.",
		"The number of secondary casters determines the spell's area of effect and duration, as shown in the table below. The spell ends early if any caster who participated in this casting contributes to another casting of *Spellfire Storm* as a Circle spell.",
		[
			["Secondary"],
			["**Casters**", "**Area of Effect**", "", "", "", "**Duration**"],
			["1-3", "40-foot-radius, 40-foot-high Cylinder", "1 Hour"],
			["4-6", "60-foot-radius, 60-foot-high Cylinder", "8 Hours"],
			["7+", "100-foot-radius, 100-foot-high Cylinder", "24 Hours"],
		],
	],
	circleSpell: ["spellfire storm-1-circle spell"], // does nothing, only used by optional feature
};
SpellsList["spellfire storm-1-circle spell"] = {
	name: "Spellfire Storm cast as Circle Spell",
	nameShort: "Spellfire Storm (circle)",
	source: [["FRHoF", 146]],
	level: 4,
	school: "Evoc",
	time: "Act",
	range: "1 mile",
	components: "M\u2020SS3" + (typePF ? "" : "+"),
	compMaterial: "Verbal, Somatic, Material (a blue star sapphire worth 25,000+ GP which the spell consumes), and each secondary caster must expend a level 3+ spell slot",
	duration: "1/8/24 h",
	description: "1/4/7 extra casters use SS 3+ to up duration \x26 Cylinder size to 1:40 ft, 2:60 ft, 7:100 ft (25k gp cons)",
	descriptionFull: [
		"This only applies when the *Spellfire Storm* spell is cast as a circle spell. See the line above for its full description and components, which apply even when cast as a circle spell.",
	].concat(SpellsList["spellfire storm"].descriptionFull.slice(4)),
	firstCol: "\u27a5",
};
SpellsList["sylune's viper"] = {
	name: "Sylun\xE9's Viper",
	classes: ["druid", "wizard"],
	source: [["FRHoF", 147]],
	level: 3,
	school: "Conj",
	time: "Bns",
	range: "Self",
	components: "V,S,M",
	compMaterial: "A snake fang",
	duration: "1 h",
	description: "15+5/SL THP, while: Climb spd; Act: 50 ft atk 1d6+1d6/SL Force dmg, Poisoned, Incap. till my SoT",
	descriptionShorter: "15+5/SL THP; Climb spd; Act: 50ft atk 1d6+1d6/SL Force dmg, Poisoned, Incap. till my SoT",
	descriptionFull: [
		"A shimmering, spectral snake encircles your body for the duration. You gain 15 Temporary Hit Points; the spell ends early if you have no Temporary Hit Points left.",
		"While the spell is active, you gain the following benefits:",
		" \u2022 **Climbing**. You gain a Climb Speed equal to your Speed.",
		" \u2022 **Venomous Bite**. As a Magic action, you can make a ranged spell attack using the snake against one creature within 50 feet. On a hit, the target takes 1d6 Force damage and has the Poisoned condition until the start of your next turn. While Poisoned, the target has the Incapacitated condition.",
		UsingHigherLvl + "For each spell slot level above 3, the number of Temporary Hit Points you gain from this spell increases by 5, and the damage of Venomous Bite increases by 1d6.",
	],
};
SpellsList["wardaway"] = {
	name: "Wardaway",
	classes: ["bard", "cleric", "paladin", "wizard"],
	source: [["FRHoF", 147]],
	level: 1,
	school: "Abjur",
	time: "Act",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A miniature clay hand",
	duration: "Instantaneous",
	save: "Con",
	description: "1 living crea 2d4+2d4/SL Force damage, half Speed, and either Act or Bns next turn; save half only",
	descriptionFull: [
		"You hurl a disorienting magical force toward one creature within range. The target makes a Constitution saving throw; Constructs and Undead automatically succeed on this save.",
		"On a failed save, the target takes 2d4 Force damage, its Speed is halved until the start of your next turn, and on its next turn, it can take only an action or a Bonus Action (but not both). On a successful save, the target takes half as much damage only.",
		UsingHigherLvl + "The damage increases by 2d4 for every spell slot level above 1.",
	],
};

// Optional features to show Circle Spell versions
RunFunctionAtEnd(function () { // NOG TESTEN
	var circleSpells = {};
	for (var spell in SpellsList) {
		if (SpellsList[spell].circleSpell) {
			circleSpells[spell] = {
				dependencies: SpellsList[spell].circleSpell,
				changes: "Added the Circle Spell version on the next line.",
			}
		}
	}
	var makeOptionalClassFeatureBase = function (sClass, iLevel) {
		var sKey = "optional_" + iLevel;
		if (!ClassList[sClass].features[sKey]) {
			ClassList[sClass].features[sKey] = {
				extraname: "Optional level " + iLevel + " " + ClassList[sClass].name + " features",
				minlevel: iLevel,
				extrachoices: [],
			}
		}
		return ClassList[sClass].features[sKey];
	};
	["bard", "cleric", "druid", "sorcerer", "wizard", "warlock"].forEach(function (sClass) {
		var baseFeature = makeOptionalClassFeatureBase(sClass, 1);
		var extraFeature = {
			name: "Show Special Circle Spells",
			source: [["FRHoF", 139]],
			extraname: "Optional " + ClassList[sClass].name + " 1",
			description: desc("Spells with special Circle Spell rules get those added as an extra line on the spell sheet."),
			spellChanges: circleSpells,
		};
		AddFeatureChoice(baseFeature, true, "Add spell sheet line for spells with special Circle Spell rules", extraFeature);
	});
});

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
MagicItemsList["adventurer's ring"] = {
	name: "Adventurer's Ring",
	source: [["FRHoF", 132]],
	type: "Ring",
	rarity: "Common",
	description: "While the cover on this ring is open, the ring produces a flame that creates no heat and consumes no fuel. It sheds Bright Light in a 20-ft radius and Dim Light for an additional 20 ft. As a Bonus Action, I can close the cover, smothering the flame, or open it again.",
	descriptionFull: "While the cover on this ring is open, the ring produces a flame that creates no heat and consumes no fuel. It sheds Bright Light in a 20-foot radius and Dim Light for an additional 20 feet. As a Bonus Action, you can close the cover, smothering the flame, or open it again.",
	action: [["bonus action", " (open/close)"]],
};
MagicItemsList["thayan spell tattoo"] = {
	name: "Thayan Spell Tattoo",
	source: [["FRHoF", 176]],
	type: "Wondrous Item",
	rarity: "Uncommon",
	attunement: true,
	description: "A tattoo holds a level 1-3 spell. While it's on my body, I always have the spell prepared and can cast it with spell slots using my spellcasting ability (or DC 13 and +5 to hit if I have none). I can also cast it once without a spell slot or components, after which the tattoo vanishes. It also vanishes if my Attunement to it ends.",
	descriptionFull: [
		"This magical tattoo contains the essence of a level 1-3 spell chosen by the tattoo's creator. While the tattoo is on your body, you always have the associated spell prepared, and you can cast the spell using any spell slots you have of the appropriate level. If you have the Spellcasting or Pact Magic feature, the spell uses your spellcasting ability; otherwise, if the spell requires a saving throw or an attack roll, the spell save DC is 13 and the attack bonus is +5. If your Attunement to the tattoo ends, the tattoo vanishes.",
		"You can also cast the spell once without a spell slot and spell components. Once the spell is cast in this way, the tattoo vanishes.",
		"***Inking Thayan Spell Tattoos***. The Thayan art of magical tattooing is highly guarded by its practitioners, and thus, *Thayan Spell Tattoos* can't be crafted like other magic items. To learn how to ink *Thayan Spell Tattoos*, you must have a Renown Score of 50+ with the Red Wizards.",
		"To ink a *Thayan Spell Tattoo*, you must have proficiency in the Arcana skill and with Calligrapher's Supplies and have the spell prepared each day of the inking. You must also have at hand any Material components required by the spell; if the spell consumes its Material components, they are consumed when you complete the tattoo. Inking a *Thayan Spell Tattoo* takes the same amount of time and money as scribing a *Spell Scroll* of an equivalent level.",
	],
	spellFirstColTitle: "Us", // used
	fixedDC: 13,
	allowUpCasting: true,
	spellcastingBonus: [{
		name: "level 1-3 spell",
		level: [1, 3],
		psionic: false,
		firstCol: "checkbox",
		times: 20,
	}],
	calcChanges: {
		spellList: [
			function (spList, spName, spType) {
				if (spName !== "thayan spell tattoo") return;
				// Manually set the spellcasting ability, either class, or fixed DC 13
				var oSpell = CurrentSpells[spName];
				delete oSpell.fixedDC_becauseAbi0;
				var isCaster = isSpellcaster("class");
				oSpell.ability = isCaster ? "class" : 0;
				oSpell.fixedDC = isCaster ? undefined : 13;
				oSpell.allowUpCasting = isCaster ? true : false;
				oSpell.abilityToUse = getSpellcastingAbility(spName);
				oSpell.bonus[spName][0].firstCol = isCaster ? "markedbox" : "checkbox";
			},
		],
	},
};

// Define the source, Forgotten Realms: Adventures in Faerûn
SourceList["FRAiF"] = {
	name: "Forgotten Realms: Adventures in Faer\xFBn",
	abbreviation: "FRAiF",
	group: "Campaign Sourcebooks",
	campaignSetting: "Forgotten Realms",
	url: "https://marketplace.dndbeyond.com/BB-ForgottenRealms-25/D4714000",
	date: "2025/11/11",
};

// Magic Items
MagicItemsList["harper pin"] = {
	name: "Harper Pin",
	source: [["FRAiF", 244]],
	type: "Wondrous Item",
	attunement: true,
	description: "Select one of the choices.",
	descriptionFull: [
		"When you attune to this pin, choose a Harper persona (see the *Forgotten Realms Player's Guide* for examples), including an alignment and a creature type. While wearing this pin, you register as that persona when targeted by magic to determine your creature type, alignment, or location.",
		"The type of pin determines its rarity and effects.",
		"***Silver Harper Pin***. When you attune to this pin, you can devise a general line of thought of 25 words or fewer. While you wear this pin, a creature that reads your thoughts detects your preprogrammed line of thought instead. A creature that takes the Study action while reading your thoughts makes a DC 13 Intelligence (Investigation) check. On a successful check, it becomes aware that the detected thoughts are preprogrammed.",
		"***Golden Harper Pin***. While wearing this pin, you can cast the *Nondetection* spell on yourself. The duration of this spell is permanent until you disable the effect (no action required), you remove the pin, or you are no longer attuned to the pin.",
	],
	choices: ["Silver Harper Pin (Uncommon)", "Golden Harper Pin (Rare)"],
	"silver harper pin (uncommon)": {
		name: "Silver Harper Pin",
		sortname: "Harper Pin, Silver",
		rarity: "Uncommon",
		description: "On attuning" + (typePF ? "" : " to this pin") + ", I pick a Harper persona (see Notes), alignment, creature type, and " + (typePF ? "preprogrammed" : "a general line of") + " thought of up to 25 words. While I wear it, magic detects me as this persona, alignment, and creature type. Mind readers detect " + (typePF ? "that" : "the preprogrammed") + " thought, but can notice if they take a Study action and a DC 13 " + (typePF ? "Int" : "Intelligence") + " (Investigation) check.",
	},
	"golden harper pin (rare)": {
		name: "Golden Harper Pin",
		sortname: "Harper Pin, Golden",
		rarity: "Rare",
		description: "On attuning to this pin, I pick a Harper persona (see Notes), alignment, and creature type. While I wear it, magic detects me as this persona, creature type, and alignment. I can use it to cast *Nondetection* on myself, which is permanent until I end it (no action), remove the pin, or I'm no longer attuned to the pin.",
		spellcastingBonus: [{
			name: "At will",
			spells: ["nondetection"],
			selection: ["nondetection"],
			firstCol: "atwill",
		}],
		spellChanges: {
			"nondetection": {
				range: "Self",
				duration: "Till dispelled",
				description: "I am hidden from all divination magic; Ends if pin is removed, attunement stops, or I want it (no Act)",
				changes: "With the *Golden Harper Pin*, I can only cast the spell on myself and it lasts until I end it (no action required), remove the pin, or am no longer attuned to it.",
			},
		},
		toNotesPage: [{
			name: "Harper Personas",
			source: [["FRHoF", 160]],
			origin: "",
			note: [
				"Harpers are masters of disguise and improvisation. The best Harpers develop a repertoire of false identities—called personas—to assume at a moment's notice. Veteran Harpers sometimes teach these personas to fellow Harpers or allies. Much in the way a knight might pass on their precious sword or shield to a squire, a Harper might bequeath the tale and attire of a persona to a less experienced Harper.",
				"Harper personas share tropes or fall into recognizable archetypes. When allies recognize a persona, they realize it's a Harper and play along. When a persona becomes too well known, Harpers retire the character and develop a new one.",
				"A character with a Disguise Kit can assume a Harper persona by succeeding on a DC 10 Charisma check to apply makeup. When I learn a persona in this way, I can roll on the Harper Personas table to randomly determine what persona I learn.",
				[
					["1d8", "Persona"],
					["1", "Rusty Riba, a rowdy smith with a folksy accent, filthy fingernails, and a quick temper"],
					["2", "Father Temino, a morose priest of Amaunator, Helm, Chauntea, or another well-known deity, who offers somber counsel in a monotone"],
					["3", "Pippi Toobs, a talented but overeager busker, whose performances include whistling, sleight of hand, and foot juggling"],
					["4", "Aargus, a humorless patriarch who's always complaining about his seven good-for-nothing kids who ran off to become adventurers"],
					["5", "Aunt Cecilia, a silent sage, friend of animals, and inveterate winker, who's never without a bag of birdseed"],
					["6", "Johann Overbridge, a scatterbrained rookie guard in ill-fitting armor who never has his papers in order"],
					["7", "Vincent, a young thrill seeker and shameless heartbreaker with a fresh black eye and a cocky grin"],
					["8", "Liza Lily, a flower seller with worried expression and a chronic cough, who looks even more pathetic than her wilted posies"],
				],
			],
		}],
	},
};
{/* Still To Finish
FRAiF_MechanicalWonder = [
	"A *Mechanical Wonder* is a semi-autonomous object imbued with magical power. *Mechanical Wonders* vary greatly in size and form depending on their function.",
	"A *Mechanical Wonder* is a dormant object until activated. To activate a *Mechanical Wonder*, you must wind the wonder with a handheld key unique to that wonder. It takes 1 minute to wind a *Mechanical Wonder*. While you wind it, you must take the Utilize action each turn.",
	"Once wound, a *Mechanical Wonder* remains activated for the duration specified in the wonder's description.",
];
MagicItemsList["mechanical wonder"] = {
	name: "Mechanical Wonder",
	source: [["FRAiF", 245]],
	type: "Wondrous Item",
	rarity: "Varies",
	description: "Select one of the choices.",
	descriptionFull: FRAiF_MechanicalWonder,
	choices: ["Mechanical Wonder (Domestic)", "Mechanical Wonder (Flying)", "Mechanical Wonder (Gyrocopter)", "Mechanical Wonder (Mobility)"],
	"mechanical wonder (domestic)": {
		name: "Mechanical Wonder (Domestic)",
		rarity: "Uncommon",
		description: typePF ? "Once wound with its key (1 min, Utilize action each turn), it operates for 10 days. It is my ally, acts right after me on my Initiative, and obeys my verbal commands (no action). Without commands, it Dodges and avoids danger. It is destroyed at 0 HP. See Companion page." : "This bipedal wonder helps with household duties. Once wound with its key (1 min, Utilize action each turn), it operates for 10 days. It is my ally, shares my Initiative, takes its turn right after mine, and obeys my verbal commands (no action required). Without commands, it takes the Dodge action and avoids danger. It is destroyed at 0 HP. See Companion page.",
		descriptionFull: FRAiF_MechanicalWonder.concat([
			"***Domestic Wonder (Uncommon)***. This bipedal wonder is designed to assist with household duties. It vaguely resembles whatever species its creator used as inspiration. An activated domestic wonder uses the **Domestic Wonder** stat block. The wonder is an ally to you and your allies. In combat, the wonder shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger. The domestic wonder is destroyed if it drops to 0 Hit Points.",
		]),
		creatureOptions: [{
			name: "Domestic Wonder",
			nameThis: "wonder",
			source: [["FRAiF", 245]],
			size: 3,
			type: "Construct",
			alignment: "Unaligned",
			ac: 9,
			hp: 5,
			hd: [1, 8],
			speed: "30 ft",
			scores: [13, 8, 13, 3, 8, 1],
			passivePerception: 9,
			challengeRating: "0",
			proficiencyBonus: 2,
			attacksAction: 0,
			attacks: [],
			traits: [{
				name: "Mechanical Determination",
				description: "If damage reduces the [THIS] to 0 Hit Points, it makes a Constitution saving throw with a DC of 5 plus the damage taken unless the damage is Lightning or from a Critical Hit. On a successful save, the [THIS] drops to 1 Hit Point instead.",
			}, {
				name: "Wind-Up Operation",
				description: "The [THIS] has the Unconscious condition until another creature winds it with the [THIS]'s unique key for 1 minute. Once wound, the [THIS] operates for 10 days or until a creature touches the [THIS] with its key as a Utilize action to deactivate it, after which the [THIS] has the Unconscious condition until it is wound again.",
			}],
		}],
	},
	"mechanical wonder (flying)": {
		name: "Mechanical Wonder (Flying)",
		rarity: "Common",
		description: typePF ? "Once wound with its key (1 min, Utilize action each turn), it operates for 24 h. It is my ally, acts right after me on my Initiative, and obeys my verbal commands (no action). Without commands, it Dodges and avoids danger. It is destroyed at 0 HP. See Companion page." : "Once wound with its key (1 min, Utilize action each turn), this flying wonder operates for 24 hours. It is my ally, shares my Initiative, takes its turn right after mine, and obeys my verbal commands (no action required). Without commands, it takes the Dodge action and avoids danger. It is destroyed at 0 HP. See Companion page.",
		descriptionFull: FRAiF_MechanicalWonder.concat([
			"An activated flying wonder uses the **Flying Wonder** stat block. The wonder is an ally to you and your allies. In combat, the wonder shares your Initiative count, but it takes its turn immediately after yours. It obeys your verbal commands (no action required by you). If you don't issue any, it takes the Dodge action and uses its movement to avoid danger. The flying wonder is destroyed if it drops to 0 Hit Points.",
		]),
		creatureOptions: [{
			name: "Flying Wonder",
			nameThis: "wonder",
			source: [["FRAiF", 246]],
			size: 5,
			type: "Construct",
			alignment: "Unaligned",
			ac: 12,
			hp: 2,
			hd: [1, 4],
			speed: "5 ft, Fly 30 ft",
			scores: [2, 15, 10, 3, 10, 1],
			immunities: "Poison; Exhaustion, Poisoned",
			senses: "Blindsight 60 ft",
			passivePerception: 10,
			languages: "Understands Common but can't speak",
			challengeRating: "0",
			proficiencyBonus: 2,
			attacksAction: 0,
			attacks: [],
			traits: [{
				name: "Increased Carrying Capacity",
				description: "The [THIS] can carry up to 100 pounds.",
			}, {
				name: "Wind-Up Operation",
				description: "The [THIS] has the Unconscious condition until another creature winds it with the [THIS]'s unique key for 1 minute. Once wound, the [THIS] operates for 24 hours or until a creature touches the [THIS] with its key as a Utilize action to deactivate it, after which the [THIS] has the Unconscious condition until it is wound again.",
			}],
			actions: [{
				name: "Chime",
				description: "As a Bonus Action, the [THIS] chirps a merry, metronomic tune. The [THIS] chooses one ally that it can see within 60 feet. Until the start of the [THIS]'s next turn, the target has Advantage on the next ability check it makes with a Musical Instrument or Tinker's Tools.",
			}, {
				name: "Sprint",
				description: "As a Bonus Action, the [THIS] takes the Dash action.",
			}],
		}],
	},
	"mechanical wonder (gyrocopter)": {
		name: "Mechanical Wonder (Gyrocopter)",
		rarity: "Rare",
		description: "Once wound with its key (1 min, Utilize action each turn), this Huge vehicle is active for 8 h, needs 1 pilot, has AC 14, HP 50, Speed 5 ft, Fly 20 ft, and deactivates over 2,000 lb cargo. A rider can Utilize to attach to/detach from 1 of 8 cords to leap and glide 5 ft per 1 ft descent, within 500 ft.",
		descriptionFull: FRAiF_MechanicalWonder.slice(0,1).concat([
			"This wagon-sized vehicle is made of brassy metal and has a spiral-shaped propeller atop it. Its midsection is open on two sides. Once wound, the gyrocopter wonder remains active for 8 hours. While active, the gyrocopter can be used as a vehicle; it requires one pilot.",
			"The gyrocopter wonder is a Huge object that weighs 500 pounds and has the following statistics: AC 14, HP 50, Speed 5 ft., and Fly Speed 20 ft. The gyrocopter can bear up to 2,000 pounds of cargo; if it bears any more than this, it deactivates.",
			"Eight spectral cords are mounted to the inside of the cargo bay. A creature riding in the gyrocopter wonder can take a Utilize action to attach itself to or detach itself from one of these cords. A creature attached to a cord can leap from the gyrocopter wonder and glide, moving up to 5 feet horizontally for every 1 foot it descends in the air. If a creature attached to a cord is ever more than 500 feet away from the gyrocopter, the cord immediately disappears and returns to the wonder.",
		]),
		weight: 500,
		action: [["action", " (attach/detach cord)"]],
	},
	"mechanical wonder (mobility)": {
		name: "Mechanical Wonder (Mobility)",
		source: [["FRAiF", 246]],
		rarity: "Common",
		description: "Once wound with its key (1 min, Utilize action each turn), this metal shell worn on my back or flank becomes a personal transport device for 24 hours. While active, my Speed increases to 30 ft and other creatures can't remove it from me unless I allow it.",
		descriptionFull: FRAiF_MechanicalWonder.slice(0,1).concat([
			"While inactive, the mobility wonder resembles a metal turtle shell with straps. It is designed to be worn on your back or flank, depending on your anatomy. Once wound, the mobility wonder transforms into a personal transport device and remains active for 24 hours. While active, the mobility wonder increases your Speed to 30 feet. Other creatures can't remove your mobility wonder from you unless you allow it.",
		]),
		speed: { walk: { spd: "fixed 30", enc: "fixed 20" } },
	},
	allowDuplicates: true,
};
*/}
MagicItemsList["tome of the dragon"] = {
	name: "Tome of the Dragon",
	source: [["FRAiF", 247]],
	type: "Wondrous Item",
	rarity: "Legendary",
	description: "Usable by a Dragon or spellcaster with two level 5 slots. With an adult or ancient dragon (alive or dead) and 80,000 GP worth of supplies, I can conduct a 180-day ritual (divided by participants) to turn it into a **Dracolich**. The tome then explodes, dealing each participant 12d6 Necrotic damage." + (typePF ? "" : " If I'm a Dragon, the cost and time are halved."),
	descriptionFull: [
		"This heavy tome is bound in dragonhide and reinforced with thick bands of cold iron. The original copies were made by wyrmspeakers of the Cult of the Dragon and bear that cult's symbol on their cover. The *Tome of the Dragon* contains the secret ritual to transform a dragon or a dead dragon's body into a dracolich.",
		"To decipher and use the *Tome of the Dragon*, you must be either a spellcaster with at least two level 5 spell slots or a Dragon. A single assistant (or more, at the DM's discretion) can help you conduct the ritual, so long as that assistant also meets the requirements to use the tome.",
		"To create a dracolich using a *Tome of the Dragon*, you must have continuous access to the body of an adult or ancient dragon (either living or dead), as well as 80,000 GP worth of supplies (which includes a gem that will serve as the anchor for the dracolich's spirit). While you have the necessary materials, you must conduct a ritual that lasts 180 days divided by the number of creatures conducting the ritual. During the ritual, you and any assistants must work without interruption, resting no more than 8 hours per day. If you are a Dragon, the cost of supplies and the ritual's duration are halved.",
		"When the ritual is complete, the tome explodes with violet light, dealing 12d6 Necrotic damage to you and each assistant. If this damage reduces a creature to 0 Hit Points, the creature is killed and immediately reanimates as a **Zombie** under the DM's control.",
		"At the end of the ritual, the target transforms into a **Dracolich**. If the ritual's target was a living dragon, that dragon dies instantly, and its spirit is transferred to the gem supplied for the ritual. If the target was a dead dragon's body, the body reanimates, and the gem is inhabited by an evil dragon spirit from the Outer Planes. The dracolich is under no obligation toward its creators and acts according to its nature.",
	],
};
MagicItemsList["windskiff"] = {
	name: "Windskiff",
	source: [["FRAiF", 247], ["FRHoF", 133]],
	type: "Wondrous Item",
	rarity: "Rare",
	description: "This jewelry has 3 charges" + (typePF ? "," : " and") + " regains all at dawn. As a Magic action while holding it, I can expend 1 charge to turn it into a Medium sail" + (typePF ? "" : "-powered") + " vehicle (AC 12, HP 30, Speed 40 ft) for 1 " + (typePF ? "h" : "hour") + " or until I use its command word. It hovers inches above any surface and glides 5 ft" + (typePF ? "" : " horizontally") + " per 1 ft descent. It and its riders take no falling " + (typePF ? "dmg." : "damage."),
	descriptionFull: [
		"*If you want to travel between the Moonshaes, you won't be able to on foot, by horse, or by cart. You'll need to sail. And while you could simply hire a boat, where's the fun in that?*",
		"This small piece of jewelry has 3 charges and regains all expended charges daily at dawn. While you are holding it, you can take a Magic action to expend 1 charge, which causes the jewelry to transform into a sail-powered personal vehicle. The vehicle is roughly the size and shape of a household door with a 10-foot-tall sail extending from one side. After 1 hour or until you use the item's command word (no action required), the transformation ends and the *Windskiff* reverts to its jewelry form.",
		"In vehicle form, a *Windskiff* is a Medium object with the following statistics: AC 12, HP 30, and Speed 40 ft. The *Windskiff* hovers a few inches above whatever surface it's on and can glide; it moves 5 feet horizontally for every 1 foot it descends in the air. A *Windskiff* and its riders take no damage from falling.",
	],
	usages: 3,
	recovery: "Dawn",
	additional: "regains 3",
	action: [["action", " (transform)"]],
};
