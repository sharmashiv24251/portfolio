import type { BlogPost } from "@/data/blogs";
import { trackerCode, trackerPrompt } from "@/data/tracker-prompt";

/**
 * Companion guide for https://www.instagram.com/p/DhQLrtIgSI7/
 *
 * The prompt's code imports the tracker from the `tracker-v1` tag of the nutrition-llm-tracker repo.
 */
export const trackerPost: BlogPost = {
  slug: "tracker",
  eyebrow: "Build Guide",
  title: "I Gave ChatGPT, Claude and Gemini a Shared Brain for My Workouts",
  summary:
    "How I replaced HealthifyMe and Hevy with an MCP server and a real database, and how you can set up your own by pasting one prompt.",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  period: "December 22, 2026",
  readingTime: "7 min read",
  author: "Shivansh Sharma",
  thumbnailUrl: "/shivansh-og.webp",
  thumbnailAlt: "Shivansh Sharma, AI Product Engineer",
  thumbnailWidth: 1200,
  thumbnailHeight: 630,
  videoLabel: "Instagram reel",
  videoUrl: "https://www.instagram.com/p/DhQLrtIgSI7/",
  tags: ["MCP", "AI", "Fitness"],
  keywords: [
    "MCP server fitness tracker",
    "ChatGPT workout tracker",
    "ChatGPT calorie tracker",
    "HealthifyMe alternative",
    "Hevy alternative",
  ],
  tldr: {
    heading: "TL;DR: copy this, paste it, go lift",
    intro:
      "Paste it into Claude, ChatGPT, Gemini or OpenCode. It walks you through a free Supabase account, puts the tracker on it and connects your AI app. Your copy comes with its own secret key, made in your browser.",
    prompt: trackerPrompt,
  },
  blocks: [
    { kind: "heading", text: "The Nerdy Version" },
    {
      kind: "paragraph",
      content: [
        "I used to hate searching for the exact niche exercise I was doing, or typing out the full name of whatever snack I was having. Now I just say it:",
      ],
    },
    {
      kind: "callout",
      content: ["“I did three sets of three reps of 100 kg bench press.”"],
    },
    {
      kind: "paragraph",
      content: [
        "ChatGPT on its own only pretends to track that. Ask it six months later how many reps you did with 100 kg and it can make up an answer. So I moved the remembering out of the chat and into a database.",
      ],
    },

    { kind: "heading", text: "One Database, Three Assistants" },
    {
      kind: "flow",
      title: "The shared brain",
      stages: [
        {
          label: "You talk to",
          nodes: [{ title: "ChatGPT" }, { title: "Claude" }, { title: "Gemini" }],
        },
        {
          label: "They all call",
          nodes: [{ title: "MCP server", detail: "39 tools, running as a Supabase Edge Function" }],
        },
        {
          label: "Which stores in",
          nodes: [{ title: "Postgres", detail: "Every set and meal is a real row" }],
        },
      ],
      caption:
        "The assistants hold none of the history. Hit the limit on one, switch to another, and your data is still there.",
    },
    {
      kind: "paragraph",
      content: [
        "MCP (Model Context Protocol) is a standard way to give an AI assistant tools it can call. A tool is a function with a name, a description and a list of inputs, like ",
        { code: "log_sets" },
        " or ",
        { code: "get_history" },
        ". The assistant reads your sentence, picks a tool and fills in the inputs. The server checks them and talks to the database.",
      ],
    },
    {
      kind: "paragraph",
      content: [
        "The server never calls an AI model itself. The app you're chatting in does all the thinking, so there is no API bill.",
      ],
    },

    { kind: "heading", text: "What Happens When I Log a Set" },
    {
      kind: "flow",
      title: "Logging a workout",
      stages: [
        { label: "I say", nodes: [{ title: "“3 sets of 3 at 100 kg bench”" }] },
        {
          label: "Assistant looks it up",
          nodes: [{ title: "find_exercise", detail: "Typos and plurals still match" }],
        },
        {
          label: "Assistant saves it",
          nodes: [{ title: "log_sets", detail: "One entry per set" }],
        },
        { label: "Database", nodes: [{ title: "3 new rows", detail: "In trk_sets" }] },
      ],
    },
    {
      kind: "code",
      language: "json",
      code: `{
  "name": "log_sets",
  "arguments": {
    "sets": [
      {
        "exercise_id": "the id find_exercise returned",
        "load_kg": 100,
        "load_type": "total",
        "full_reps": 3,
        "raw_text": "three sets of three reps of 100 kg bench press"
      }
    ]
  }
}`,
      caption: "Shortened to one set. The real call has three.",
    },
    {
      kind: "paragraph",
      content: [
        { code: "load_type" },
        " says how the weight is counted: the whole bar, per dumbbell, per side of a machine, or added to bodyweight. Without it, 20 kg dumbbells and a 20 kg barbell look like the same lift. ",
        { code: "raw_text" },
        " keeps my exact words, so a wrong entry can be checked later.",
      ],
    },

    { kind: "heading", text: "What Happens When I Send a Food Photo" },
    {
      kind: "flow",
      title: "Logging a snack",
      stages: [
        { label: "I send", nodes: [{ title: "A photo of the label" }] },
        {
          label: "Assistant",
          nodes: [{ title: "Reads the brand and the numbers" }],
        },
        {
          label: "MCP server",
          nodes: [
            { title: "save_food", detail: "Values per 100 g, kept for next time" },
            { title: "log_food", detail: "How much I ate" },
          ],
        },
        { label: "Database", nodes: [{ title: "Calories added to the day" }] },
      ],
      caption: "The photo stays in your chat app. Only the food and its numbers are saved.",
    },
    {
      kind: "paragraph",
      content: [
        "Next time I just say “had that bar again”. The food is already saved, so the numbers come from the label I scanned before.",
      ],
    },
    {
      kind: "paragraph",
      content: [
        "Home food has no label, so the assistant estimates it. That entry is saved as ",
        { code: "estimate" },
        " with the assumptions it made, such as portion size and oil. I can always tell a guess from a label.",
      ],
    },

    { kind: "heading", text: "Asking “How Is My Cut Going?”" },
    {
      kind: "flow",
      title: "Reading it back",
      stages: [
        { label: "I ask", nodes: [{ title: "“How is my cut going so far?”" }] },
        {
          label: "MCP server",
          nodes: [
            { title: "get_history", detail: "Totals for each day" },
            { title: "get_trends", detail: "Weight and weekly averages" },
          ],
        },
        {
          label: "Assistant",
          nodes: [{ title: "Explains the trend", detail: "Including the Sunday I crossed 3,000" }],
        },
      ],
      caption: "The database adds up the calories. The assistant only puts the result into words.",
    },
    {
      kind: "paragraph",
      content: [
        "Language models are unreliable at adding up long lists, so daily totals and weekly averages are SQL. Advice, like what weight to try next, is left to the assistant, which can see every set I've logged.",
      ],
    },

    { kind: "heading", text: "What Gets Stored" },
    {
      kind: "list",
      items: [
        ["Training: exercises, workouts, sets, and a plan if you follow one"],
        ["Food: your saved foods, what you ate, and daily targets"],
        ["Body: weight, measurements, sleep, steps, water and a daily check-in"],
        ["Routines such as supplements, plus notes on your goals and decisions"],
        ["An edit log, so a wrong edit or delete can be undone"],
      ],
    },

    { kind: "heading", text: "How the Setup Works" },
    {
      kind: "paragraph",
      content: [
        "I wanted the setup to work even with a small, cheap model, so the prompt doesn't ask the AI to write anything. The whole install is two lines:",
      ],
    },
    {
      kind: "code",
      language: "ts",
      code: trackerCode,
      caption: "The copy button fills in your key and timezone.",
    },
    {
      kind: "flow",
      title: "From empty project to working tracker",
      stages: [
        {
          label: "You",
          nodes: [{ title: "Create a free Supabase project" }],
        },
        {
          label: "You or your AI",
          nodes: [{ title: "Deploy the two lines", detail: "They load the tracker from my GitHub repo" }],
        },
        {
          label: "First visit to your link",
          nodes: [{ title: "The tables get created", detail: "All or nothing, and only once" }],
        },
        {
          label: "Your AI app",
          nodes: [{ title: "Add the link", detail: "As a custom MCP server" }],
        },
      ],
    },
    {
      kind: "paragraph",
      content: [
        "The obvious way is to have the AI run every database migration itself. That's over 100 KB of SQL to copy perfectly, and one wrong character breaks it. So the function carries its own migrations and runs them.",
      ],
    },

    { kind: "heading", text: "Which Apps Can Connect" },
    {
      kind: "paragraph",
      content: ["This is what the official help pages say as of December 2026. It changes often."],
    },
    {
      kind: "list",
      items: [
        ["Claude: works on the Free plan, which allows one custom connector. Start here."],
        [
          "ChatGPT: website only. OpenAI's help page lists custom MCP servers for Business, Enterprise and Edu. If you don't see “Add custom MCP server” under Plugins, your plan doesn't have it.",
        ],
        ["Gemini: personal Google accounts, 18 or over, and only in the United States for now."],
        ["OpenCode and Claude Code: one command each. OpenCode also offers free models."],
      ],
    },

    { kind: "heading", text: "What It Costs and Where It Breaks" },
    {
      kind: "list",
      items: [
        [
          "Supabase's free plan includes a 500 MB database and 500,000 function calls a month. One person logging text won't get near that.",
        ],
        [
          "Free projects pause after about a week without use. Your data stays, and you restore the project from the Supabase dashboard.",
        ],
        [
          "Your link is your password. Anyone who has it can read and change your log, so never post it or show it in a screenshot. If it leaks, change the key in the function code and deploy again.",
        ],
        [
          "I can't see your data. It sits in your own Supabase project. Your AI app still sees whatever you type into it, as always.",
        ],
        ["Calorie estimates from a photo of a plate are guesses. Labels are much better."],
      ],
    },
    {
      kind: "paragraph",
      content: [
        "The only side effect so far: I got way too comfortable venting to ChatGPT about my personal life.",
      ],
    },
  ],
};
