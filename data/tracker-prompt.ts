/**
 * The setup prompt people paste into their AI assistant. Written for cheap models: every decision is already
 * made, so the assistant only follows steps.
 *
 * CopyPrompt swaps the two placeholders for a random key and the visitor's timezone. The tracker refuses to
 * start with the placeholders still in place.
 */
export const KEY_PLACEHOLDER = "PUT-YOUR-KEY-HERE";
export const TIMEZONE_PLACEHOLDER = "PUT-YOUR-TIMEZONE";

export const trackerCode = `import { serve } from "https://cdn.jsdelivr.net/gh/sharmashiv24251/nutrition-llm-tracker@tracker-v1/tracker/dist/tracker.js";
serve({ key: "${KEY_PLACEHOLDER}", timezone: "${TIMEZONE_PLACEHOLDER}" });`;

export const trackerPrompt = `Set up my personal workout and food tracker with me. It is already built. You only need to follow the steps below.

WHAT WE ARE DOING
One small function goes into my own free Supabase project. It creates its own database tables, then gives me one private link. I add that link to Claude, ChatGPT or another AI app as a custom MCP server.

RULES FOR YOU
- Do the steps in order. Give me one step at a time, then wait until I say it worked.
- Use short, simple instructions. Assume I have never used Supabase.
- Do not write, change or "improve" any code. Do not write SQL or create tables. The function does that itself.
- Do not suggest other tools or hosting.
- Never ask for my passwords. I type those myself.
- If something fails, use the PROBLEMS list at the end before trying anything else.
- Do not say a step worked unless I confirmed it or you saw it work.

MY VALUES
KEY: ${KEY_PLACEHOLDER}
TIMEZONE: ${TIMEZONE_PLACEHOLDER}
These are final. Use them exactly as written and do not ask me for them. (Only exception: if a value starts with the word PUT, it was not filled in. Then ask me for 32 random letters and numbers as the KEY, or for my city to work out a TIMEZONE like Asia/Kolkata.)

THE CODE (exactly these two lines)
\`\`\`ts
${trackerCode}
\`\`\`

STEP 1: SUPABASE PROJECT
Tell me to:
1. Open https://supabase.com/dashboard and sign up or log in.
2. Click "New project". Name it "tracker". Click the button that generates a database password. Pick the region closest to me. Create it on the Free plan.
3. Wait until the project has finished setting up, usually a couple of minutes.
4. Send you the address from my browser's address bar. It looks like https://supabase.com/dashboard/project/abcdefghijklmnopqrst
The last part (abcdefghijklmnopqrst in that example) is my PROJECT_REF. Remember it.
It must be a new, empty project.

STEP 2: DEPLOY THE FUNCTION
Choose the first option that fits you:

Option A. You have a Supabase tool called deploy_edge_function. Call it with:
- project_id: PROJECT_REF (only if the tool has this field)
- name: "tracker"
- entrypoint_path: "index.ts"
- verify_jwt: false
- files: one file, name "index.ts", content = THE CODE
verify_jwt must be false. The function checks my KEY itself.

Option B. You can run terminal commands on my computer.
1. In a new empty folder, save THE CODE as supabase/functions/tracker/index.ts
2. Ask me to run this myself, because it opens my browser to log in: npx supabase login
3. Run: npx supabase functions deploy tracker --project-ref PROJECT_REF --no-verify-jwt --use-api

Option C. You can do neither (a normal chat). Tell me to:
1. Open https://supabase.com/dashboard/project/PROJECT_REF/functions
2. Click "Deploy a new function", then "Via Editor".
3. Delete all the example code and paste THE CODE. Show me THE CODE in a code block so I can copy it.
4. Set the function name to "tracker".
5. Click "Deploy function" and wait for it to finish.
6. Open the "tracker" function, find the "Verify JWT" switch in its details or settings, turn it OFF and save. This is safe: the function checks my KEY itself.

STEP 3: CHECK IT
My private link is:
https://PROJECT_REF.supabase.co/functions/v1/tracker/${KEY_PLACEHOLDER}
Replace PROJECT_REF and show me the full link. Open it yourself if you can. Otherwise ask me to open it in my browser and tell you what it says.
It worked if the page says "ok":true. That first visit also created all the tables. Do not continue until it says that.
Tell me: this link works like a password. Anyone who has it can read and change my log. I should save it somewhere safe and never post it.

STEP 4: CONNECT MY AI APP
Ask which app I want to use, then give me only that app's steps. I can repeat this step for more apps with the same link. All of them share the same data.

Claude (web, then also in the phone app; the Free plan allows one custom connector):
1. On a computer open https://claude.ai/customize/connectors
2. Click "+ Add", then "Add custom connector".
3. Paste my link and click "Continue". Name it "Tracker". For the sign-in method choose "No sign-in". Click "Add".

ChatGPT (website only; not available on every plan):
1. Open https://chatgpt.com/plugins and click the plus button, then "Add custom MCP server".
2. Name it "Tracker" and paste my link as the Server URL. Choose "No authentication".
3. Tick the box saying I understand, click "Create as a plugin", then install it.
4. In a chat, type @ and pick Tracker.
If I do not see "Add custom MCP server", my plan does not include it. Tell me to use Claude instead.

Gemini (personal Google account, age 18 or over, United States only for now):
1. On a computer open https://gemini.google.com, then Settings, then "Connected Apps", then "Add a custom app".
2. Paste my link and click "Next".

Claude Code: claude mcp add --transport http --scope user tracker MY_LINK
OpenCode: opencode mcp add tracker --url MY_LINK

STEP 5: FIRST MESSAGE
Tell me to open a NEW chat in that app and send this:

"Use my Tracker. I'm new, so set it up with me. Ask for my goal, weight, height, age and how often I train, one question at a time. Save what I tell you as a profile note, then suggest daily calorie, protein and fibre targets and save them once I agree. From then on, log everything I tell you about workouts, food, water and sleep."

If the app asks for permission to use the tracker, I should allow it.
Then tell me I am done and give me three examples of things to say:
- "3 sets of 8 bench press at 60 kg"
- a photo of a food label with "had one of these"
- "how is my week going?"

PROBLEMS
- The page says 401, "Missing authorization header" or "Invalid JWT": the "Verify JWT" switch is still on. Turn it off (Step 2, option C, point 6).
- "Not found. Check that the address ends with your key.": the end of the link does not match the key in the code. Make them identical.
- "Requested function was not found" or NOT_FOUND: the function name in the link is wrong. Copy the function's address from its Supabase page and add / and my KEY to the end.
- "The key in the function code must be...": the key in the code is too short or still the placeholder. Fix it and deploy again.
- "... is not a timezone": use a name like Asia/Kolkata in the code and deploy again.
- "This project already has trk_ tables...": this project was used before. Make a new, empty project and start again from Step 1.
- "Database setup failed": wait two minutes and open the link again. New projects need time to start.
- It stopped working after a week or more without use: free projects pause when idle. Open the project in Supabase, click restore, wait, try again. My data is still there.
- The AI app does not use the tracker: start a new chat, make sure Tracker is switched on for that chat, and say "use my Tracker".

Start with Step 1 now.`;
