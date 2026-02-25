export const questions = [
  {
    id: 'q1',
    part: 1,
    questionNumber: 1,
    totalInPart: 5,
    bubbleText: "Which way do you roll most? \ud83d\udee3\ufe0f",
    questionText: "Which South Texas corridor do you drive most often?",
    type: 'single',
    progress: 10,
    nextScreen: 'q2',
    options: [
      {
        text: "SA to Houston \u00b7 I-10 East / US-90",
        response: "You keep Houston moving! \ud83c\udfd9\ufe0f Respect."
      },
      {
        text: "SA to Austin \u00b7 I-35 North",
        response: "Austin gets its goods because of you! \ud83e\udd18"
      },
      {
        text: "SA to Kerrville \u00b7 I-10 West / TX-16",
        response: "Hill country roads \u2014 you are living the dream! \ud83c\udf04"
      },
      {
        text: "All three \u2014 I run them all",
        response: "Triple duty \u2014 absolute legend! \ud83c\udfc6"
      }
    ]
  },
  {
    id: 'q2',
    part: 1,
    questionNumber: 2,
    totalInPart: 5,
    bubbleText: "Real talk \u2014 how bad is it? \ud83d\ude24",
    questionText: "How often do you struggle to find safe, legal truck parking on your route?",
    type: 'single',
    progress: 28,
    nextScreen: 'q3',
    options: [
      {
        text: "Almost every trip \u2014 it is a real problem",
        response: "That is a DAILY headache \u2014 this lot is for YOU. \ud83d\udcaa"
      },
      {
        text: "Several times a month \u2014 pretty often",
        response: "That adds up fast. You deserve better! \ud83d\ude4c"
      },
      {
        text: "Sometimes \u2014 depends on the day",
        response: "The unpredictability alone is stressful. We hear you! \ud83d\udc42"
      },
      {
        text: "Rarely \u2014 I usually find somewhere okay",
        response: "Good for you \u2014 still great to get your input! \ud83d\ude0a"
      }
    ]
  },
  {
    id: 'q3',
    part: 1,
    questionNumber: 3,
    totalInPart: 5,
    bubbleText: "Would you actually use it? \ud83e\udd14",
    questionText: "If a secured, gated, private truck yard existed on your corridor \u2014 would you use it?",
    type: 'single',
    progress: 46,
    nextScreen: 'q4',
    options: [
      {
        text: "Yes \u2014 I would sign up for monthly parking",
        response: "Monthly it is! We are building this FOR you. \ud83c\udf89"
      },
      {
        text: "Yes \u2014 but pay per night, not monthly",
        response: "Pay-as-you-go works great. Smart thinking! \ud83d\udc4d"
      },
      {
        text: "Maybe \u2014 depends on price and location",
        response: "Totally fair \u2014 your honesty helps us get it right! \ud83d\udca1"
      },
      {
        text: "Probably not \u2014 I find free spots fine",
        response: "No worries \u2014 still great to know! Every answer counts. \ud83d\ude4f"
      }
    ]
  },
  {
    id: 'q4',
    part: 1,
    questionNumber: 4,
    totalInPart: 5,
    bubbleText: "Let's talk numbers \ud83d\udcb0",
    questionText: "What is the MOST you would pay per month for a guaranteed, secure spot?",
    type: 'single',
    progress: 64,
    nextScreen: 'q5',
    options: [
      {
        text: "$75 per month",
        response: "Every dollar matters on the road. We respect that! \ud83d\udcaf"
      },
      {
        text: "$100 per month",
        response: "Super helpful to know \u2014 writing it down! \u270d\ufe0f"
      },
      {
        text: "$125 per month",
        response: "Right in the sweet spot! Great answer. \ud83c\udfaf"
      },
      {
        text: "$150 per month",
        response: "You know your worth \u2014 and so does your rig! \ud83d\udcaa"
      },
      {
        text: "$175 or more per month",
        response: "Peace of mind has real value. We hear you! \ud83d\ude4c"
      },
      {
        text: "I would only pay per night, not monthly",
        response: "Night-by-night works too \u2014 good to know! \ud83c\udf19"
      }
    ]
  },
  {
    id: 'q5',
    part: 1,
    questionNumber: 5,
    totalInPart: 5,
    bubbleText: "Last one for Part 1! Pick your top 2 \ud83c\udf1f",
    questionText: "Which TWO features matter most to you in a parking lot?",
    type: 'multi',
    maxSelect: 2,
    progress: 82,
    nextScreen: 'break',
    response: "Perfect picks! Your priorities are locked in. \ud83c\udfaf",
    options: [
      { text: "\ud83d\udd10 Gated with personal key code" },
      { text: "\ud83d\udcf7 Security cameras all over the lot" },
      { text: "\ud83d\udca1 Fully lit perimeter lighting all night" },
      { text: "\u26fd Located near fuel and food" },
      { text: "\ud83d\udcf1 Pay and manage on your phone only" },
      { text: "\ud83d\udcb2 Lowest possible price \u2014 nothing else matters" }
    ]
  },
  {
    id: 'q6',
    part: 2,
    questionNumber: 6,
    totalInPart: 5,
    bubbleText: "Okay real talk \u2014 gravel or pavement? \ud83e\udd37\u200d\u2640\ufe0f",
    questionText: "Is a gravel surface a deal breaker \u2014 or is paved asphalt required?",
    type: 'single',
    progress: 55,
    nextScreen: 'q7',
    options: [
      {
        text: "Gravel is completely fine \u2014 safe spot is all I need",
        response: "Gravel crew! Low cost, same safety. Smart driver! \ud83e\udea8"
      },
      {
        text: "Gravel is okay if the price is lower",
        response: "Fair deal \u2014 deal hunters unite! \ud83d\udcb0"
      },
      {
        text: "I strongly prefer paved \u2014 gravel is hard on my rig",
        response: "Pavement preference noted \u2014 loud and clear! \ud83d\udccb"
      },
      {
        text: "Pavement is a must \u2014 gravel is a deal breaker",
        response: "Paved or bust \u2014 we hear you! \ud83d\udee3\ufe0f"
      }
    ]
  },
  {
    id: 'q7',
    part: 2,
    questionNumber: 7,
    totalInPart: 5,
    bubbleText: "Water on site \u2014 yes or no? \ud83d\udca7",
    questionText: "Does the lot need to have water access available?",
    type: 'single',
    progress: 64,
    nextScreen: 'q8',
    options: [
      {
        text: "No \u2014 I just need safe parking, nothing else",
        response: "No water no problem \u2014 you are low maintenance. Love it! \ud83d\udc4f"
      },
      {
        text: "Would be nice but not required",
        response: "Nice to have, not a dealbreaker. Totally reasonable! \u2705"
      },
      {
        text: "Yes \u2014 water access is important to me",
        response: "Great to know \u2014 writing that down! \ud83d\udcdd"
      },
      {
        text: "No water access would be a deal breaker",
        response: "Loud and clear \u2014 noted at top of list! \ud83d\udca7"
      }
    ]
  },
  {
    id: 'q8',
    part: 2,
    questionNumber: 8,
    totalInPart: 5,
    bubbleText: "Phone only \u2014 can you handle it? \ud83d\udcf1",
    questionText: "Are you okay with a park-and-leave setup \u2014 no attendant, just your phone and a key code?",
    type: 'single',
    progress: 73,
    nextScreen: 'q9',
    options: [
      {
        text: "Yes \u2014 that is actually ideal for me",
        response: "No people, no problem! That is the future. \ud83e\udd16"
      },
      {
        text: "Yes \u2014 as long as security cameras are watching",
        response: "Cameras on, no worries on. Smart thinking! \ud83d\udcf7"
      },
      {
        text: "I would prefer some kind of support available",
        response: "A little backup goes a long way. Makes sense! \u260e\ufe0f"
      },
      {
        text: "I need someone on site for security",
        response: "Safety first \u2014 real driver mindset. \ud83d\udcaf"
      }
    ]
  },
  {
    id: 'q9',
    part: 2,
    questionNumber: 9,
    totalInPart: 5,
    bubbleText: "What are you seeing out there? \ud83d\udc40",
    questionText: "What do you typically pay for overnight parking \u2014 or what do you see others charge in this area?",
    type: 'single',
    progress: 82,
    nextScreen: 'q10',
    options: [
      {
        text: "Nothing \u2014 I always find free spots",
        response: "Free spots are getting rarer. You are resourceful! \ud83d\uddfa\ufe0f"
      },
      {
        text: "Under $20 per night",
        response: "Under $20 \u2014 great intel. Thank you! \ud83d\udcca"
      },
      {
        text: "$20 to $35 per night",
        response: "Market rate in many places. Helpful! \ud83d\udca1"
      },
      {
        text: "$35 to $50 per night",
        response: "Wow \u2014 that adds up fast on a long haul! \ud83d\ude2e"
      },
      {
        text: "I have never seen paid parking offered here",
        response: "That is exactly why we are building one! \ud83c\udfd7\ufe0f"
      }
    ]
  }
];

export const thumbsResponses = [
  "Amazing answer! \ud83d\udc4f",
  "Love that! \u2728",
  "So helpful! \ud83d\ude4c",
  "You are the best! \ud83c\udf1f",
  "Gold right there! \ud83d\udc9b"
];

export const getRandomThumbsResponse = () => {
  return thumbsResponses[Math.floor(Math.random() * thumbsResponses.length)];
};
