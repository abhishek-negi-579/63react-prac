import { useState, useEffect, useRef } from "react";
import "./main.css";
import Icon from "@mdi/react";
import {
  mdiPlus,
  mdiMenu,
  mdiEyeOffOutline,
  mdiViewDashboardVariant,
  mdiWhiteBalanceSunny,
  mdiEyeArrowRightOutline,
  mdiDelete,
  mdiPlusThick,
  mdiChevronDown,
} from "@mdi/js";
import { mdiViewDashboardVariantOutline } from "@mdi/js";
import TaskCard from "./TaskCard";
import { ulid } from "ulid";
import { useTheme } from "./useTheme";

const HomePage = () => {
  const { theme, toggleTheme } = useTheme();
  const intitialBoards = [
    {
      id: "100",
      title: "Platform Launch",
      isSelected: false,
      status: [
        {
          id: "200",
          title: "TODO",
        },
        {
          id: "201",
          title: "DOING",
        },
        {
          id: "202",
          title: "DONE",
        },
      ],
      tasks: [
        {
          id: "300",
          position: 0,
          title: "Build UI for onboarding flow",
          desc: "",
          statusID: "200",
          subTasks: [
            {
              id: "400",
              title: "Sign up page",
              isDone: true,
            },
            {
              id: "401",
              title: "Sign in page",
              isDone: false,
            },
            {
              id: "402",
              title: "Welcome page",
              isDone: false,
            },
          ],
        },
        {
          id: "301",
          position: 1,
          title: "Build UI search",
          desc: "",
          statusID: "200",
          subTasks: [
            {
              id: "403",
              title: "Search page",
              isDone: false,
            },
          ],
        },
        {
          id: "302",
          position: 0,
          title: "Design settings and search pages",
          desc: "DSSP",
          statusID: "201",
          subTasks: [
            {
              id: "404",
              title: "Settings - Account Page",
              isDone: true,
            },
            {
              id: "405",
              title: "Settings - Billing Page",
              isDone: true,
            },
            {
              id: "406",
              title: "Search Page",
              isDone: false,
            },
          ],
        },
        {
          id: "303",
          position: 1,
          title: "Add account management endpoints",
          desc: "AAME",
          statusID: "201",
          subTasks: [
            {
              id: "407",
              title: "Upgrade Plaan",
              isDone: true,
            },
            {
              id: "408",
              title: "Cancel Plan",
              isDone: true,
            },
            {
              id: "409",
              title: "Upgrade Payment Method",
              isDone: false,
            },
          ],
        },
        {
          id: "304",
          position: 0,
          title: "Conduct 5 wireframe tests",
          desc: "Ensure the layout continues to make sense and we have strong buy-in from potential users.",
          statusID: "202",
          subTasks: [
            {
              id: "410",
              title: "Complete 5 wireframe prototype tests",
              isDone: true,
            },
          ],
        },
        {
          id: "305",
          position: 1,
          title: "Create wireframe prototype",
          desc: "Create a greyscale clickable wireframe prototype to test our asssumptions so far.",
          statusID: "202",
          subTasks: [
            {
              id: "411",
              title: "Create clickable wireframe prototype in Balsamiq",
              isDone: true,
            },
          ],
        },
      ],
    },
    {
      id: "101",
      title: "Marketing Campaign",
      isSelected: false,
      status: [
        { id: "210", title: "TODO" },
        { id: "211", title: "DOING" },
        { id: "212", title: "DONE" },
      ],
      tasks: [
        {
          id: "500",
          position: 0,
          title: "Define target audience",
          desc: "Research demographics and create customer personas.",
          statusID: "210",
          subTasks: [
            { id: "600", title: "Gather customer survey data", isDone: true },
            {
              id: "601",
              title: "Analyze market research reports",
              isDone: false,
            },
          ],
        },
        {
          id: "501",
          position: 1,
          title: "Develop campaign messaging",
          desc: "",
          statusID: "210",
          subTasks: [
            { id: "602", title: "Draft key value propositions", isDone: false },
            { id: "603", title: "Review with copywriter", isDone: false },
          ],
        },
        {
          id: "502",
          position: 0,
          title: "Design ad creatives",
          desc: "Create banners and social media graphics.",
          statusID: "211",
          subTasks: [
            { id: "604", title: "Wireframe banner layouts", isDone: true },
            { id: "605", title: "Finalize color palette", isDone: false },
          ],
        },
        {
          id: "503",
          position: 0,
          title: "Launch email newsletter",
          desc: "Send initial promotional email blast.",
          statusID: "212",
          subTasks: [
            { id: "606", title: "Compile email list", isDone: true },
            { id: "607", title: "Set up mailchimp campaign", isDone: true },
          ],
        },
      ],
    },
    {
      id: "102",
      title: "Mobile App Development",
      isSelected: false,
      status: [
        { id: "220", title: "TODO" },
        { id: "221", title: "DOING" },
        { id: "222", title: "DONE" },
      ],
      tasks: [
        {
          id: "510",
          position: 0,
          title: "Set up project repository",
          desc: "",
          statusID: "220",
          subTasks: [
            { id: "608", title: "Initialize Git and remote", isDone: true },
            { id: "609", title: "Configure CI/CD pipeline", isDone: false },
          ],
        },
        {
          id: "511",
          position: 1,
          title: "Design login screen UI",
          desc: "Create wireframes for login and signup flow.",
          statusID: "220",
          subTasks: [
            {
              id: "610",
              title: "Sketch low-fidelity wireframes",
              isDone: false,
            },
            { id: "611", title: "Review with UX team", isDone: false },
          ],
        },
        {
          id: "512",
          position: 0,
          title: "Implement user authentication",
          desc: "OAuth integration and token management.",
          statusID: "221",
          subTasks: [
            { id: "612", title: "Integrate Firebase Auth", isDone: true },
            { id: "613", title: "Store tokens securely", isDone: false },
          ],
        },
        {
          id: "513",
          position: 0,
          title: "Publish to App Store",
          desc: "Prepare icons, screenshots, and metadata.",
          statusID: "222",
          subTasks: [
            { id: "614", title: "Generate app icons", isDone: true },
            { id: "615", title: "Write store description", isDone: true },
          ],
        },
      ],
    },
    {
      id: "103",
      title: "Website Redesign",
      isSelected: false,
      status: [
        { id: "230", title: "TODO" },
        { id: "231", title: "DOING" },
        { id: "232", title: "DONE" },
      ],
      tasks: [
        {
          id: "520",
          position: 0,
          title: "Audit current site",
          desc: "Identify outdated pages and components.",
          statusID: "230",
          subTasks: [
            { id: "616", title: "List legacy styles", isDone: true },
            { id: "617", title: "Note broken links", isDone: false },
          ],
        },
        {
          id: "521",
          position: 1,
          title: "Create new color palette",
          desc: "",
          statusID: "230",
          subTasks: [
            { id: "618", title: "Research brand guidelines", isDone: true },
            {
              id: "619",
              title: "Select primary/secondary colors",
              isDone: false,
            },
          ],
        },
        {
          id: "522",
          position: 0,
          title: "Implement responsive grid",
          desc: "Switch to CSS Grid for main layout.",
          statusID: "231",
          subTasks: [
            { id: "620", title: "Define grid breakpoints", isDone: true },
            { id: "621", title: "Test on multiple devices", isDone: false },
          ],
        },
        {
          id: "523",
          position: 1,
          title: "Migrate content to CMS",
          desc: "Set up headless CMS for blog posts.",
          statusID: "231",
          subTasks: [
            { id: "622", title: "Install Contentful plugin", isDone: true },
            { id: "623", title: "Import existing articles", isDone: false },
          ],
        },
        {
          id: "524",
          position: 0,
          title: "Deploy redesigned site",
          desc: "Push to production and verify performance.",
          statusID: "232",
          subTasks: [
            { id: "624", title: "Optimize images", isDone: true },
            { id: "625", title: "Run Lighthouse audit", isDone: true },
          ],
        },
      ],
    },
    {
      id: "104",
      title: "Customer Feedback Integration",
      isSelected: false,
      status: [
        { id: "240", title: "TODO" },
        { id: "241", title: "DOING" },
        { id: "242", title: "DONE" },
      ],
      tasks: [
        {
          id: "530",
          position: 0,
          title: "Choose feedback tool",
          desc: "Evaluate Zendesk vs. Intercom vs. Typeform.",
          statusID: "240",
          subTasks: [
            { id: "626", title: "List pros/cons for each", isDone: false },
            { id: "627", title: "Get pricing quotes", isDone: false },
          ],
        },
        {
          id: "531",
          position: 1,
          title: "Design feedback form UI",
          desc: "",
          statusID: "240",
          subTasks: [
            { id: "628", title: "Mock up form fields", isDone: false },
            { id: "629", title: "Review with product team", isDone: false },
          ],
        },
        {
          id: "532",
          position: 0,
          title: "Implement feedback widget",
          desc: "Embed widget on contact page.",
          statusID: "241",
          subTasks: [
            { id: "630", title: "Add JavaScript snippet", isDone: true },
            { id: "631", title: "Style to match site theme", isDone: false },
          ],
        },
        {
          id: "533",
          position: 0,
          title: "Analyze responses",
          desc: "Generate weekly summary reports.",
          statusID: "242",
          subTasks: [
            {
              id: "632",
              title: "Set up Google Sheets integration",
              isDone: true,
            },
            { id: "633", title: "Create pivot tables", isDone: true },
          ],
        },
      ],
    },
    {
      id: "105",
      title: "Release v2.0",
      isSelected: false,
      status: [
        { id: "250", title: "TODO" },
        { id: "251", title: "DOING" },
        { id: "252", title: "DONE" },
      ],
      tasks: [
        {
          id: "540",
          position: 0,
          title: "Finalize release notes",
          desc: "Document all new features and fixes.",
          statusID: "250",
          subTasks: [
            { id: "634", title: "Draft feature list", isDone: true },
            { id: "635", title: "Review with QA team", isDone: false },
          ],
        },
        {
          id: "541",
          position: 1,
          title: "Tag Git release",
          desc: "",
          statusID: "250",
          subTasks: [
            { id: "636", title: "Bump package.json version", isDone: false },
          ],
        },
        {
          id: "542",
          position: 0,
          title: "Run staging deployment",
          desc: "Deploy to staging server and smoke test.",
          statusID: "251",
          subTasks: [
            { id: "637", title: "Deploy Docker image", isDone: true },
            { id: "638", title: "Verify API endpoints", isDone: false },
          ],
        },
        {
          id: "543",
          position: 1,
          title: "Perform final regression tests",
          desc: "Ensure no critical bugs remain.",
          statusID: "251",
          subTasks: [
            { id: "639", title: "Test payment flow", isDone: true },
            { id: "640", title: "Test user permissions", isDone: false },
          ],
        },
        {
          id: "544",
          position: 0,
          title: "Launch v2.0 to production",
          desc: "Update DNS records and monitor logs.",
          statusID: "252",
          subTasks: [
            { id: "641", title: "Update load balancer", isDone: true },
            { id: "642", title: "Announce on social channels", isDone: true },
          ],
        },
      ],
    },
    {
      id: "106",
      title: "Data Migration",
      isSelected: false,
      status: [
        { id: "260", title: "TODO" },
        { id: "261", title: "DOING" },
        { id: "262", title: "DONE" },
      ],
      tasks: [
        {
          id: "550",
          position: 0,
          title: "Audit existing database schema",
          desc: "Identify deprecated tables and columns.",
          statusID: "260",
          subTasks: [
            { id: "643", title: "List all tables", isDone: true },
            { id: "644", title: "Note foreign key constraints", isDone: false },
          ],
        },
        {
          id: "551",
          position: 1,
          title: "Design new schema",
          desc: "",
          statusID: "260",
          subTasks: [
            { id: "645", title: "Model ER diagram", isDone: false },
            { id: "646", title: "Review relationships", isDone: false },
          ],
        },
        {
          id: "552",
          position: 0,
          title: "Write migration scripts",
          desc: "Use Node.js scripts to transform data.",
          statusID: "261",
          subTasks: [
            { id: "647", title: "Export data from old DB", isDone: true },
            { id: "648", title: "Map old IDs to new IDs", isDone: false },
          ],
        },
        {
          id: "553",
          position: 0,
          title: "Validate migrated data",
          desc: "Run checksums and spot audits.",
          statusID: "261",
          subTasks: [
            { id: "649", title: "Compare record counts", isDone: true },
            { id: "650", title: "Verify data integrity", isDone: false },
          ],
        },
        {
          id: "554",
          position: 0,
          title: "Decommission old database",
          desc: "Shut down old servers after verifying migration.",
          statusID: "262",
          subTasks: [
            { id: "651", title: "Take final backup", isDone: true },
            { id: "652", title: "Power off legacy servers", isDone: true },
          ],
        },
      ],
    },
    {
      id: "107",
      title: "User Analytics Dashboard",
      isSelected: false,
      status: [
        { id: "270", title: "TODO" },
        { id: "271", title: "DOING" },
        { id: "272", title: "DONE" },
      ],
      tasks: [
        {
          id: "560",
          position: 0,
          title: "Gather requirements",
          desc: "Meet stakeholders to define key metrics.",
          statusID: "270",
          subTasks: [
            { id: "653", title: "Schedule kick-off meeting", isDone: true },
            { id: "654", title: "Document KPIs", isDone: false },
          ],
        },
        {
          id: "561",
          position: 1,
          title: "Design wireframes",
          desc: "",
          statusID: "270",
          subTasks: [
            { id: "655", title: "Draw mock charts", isDone: false },
            { id: "656", title: "Review with UX lead", isDone: false },
          ],
        },
        {
          id: "562",
          position: 0,
          title: "Set up data pipeline",
          desc: "Ingest events from user actions to data warehouse.",
          statusID: "271",
          subTasks: [
            { id: "657", title: "Configure Kafka topic", isDone: true },
            { id: "658", title: "Test ETL jobs", isDone: false },
          ],
        },
        {
          id: "563",
          position: 1,
          title: "Build dashboard UI",
          desc: "Use React + Chart.js for visualizations.",
          statusID: "271",
          subTasks: [
            { id: "659", title: "Set up chart components", isDone: true },
            { id: "660", title: "Implement date filters", isDone: false },
          ],
        },
        {
          id: "564",
          position: 0,
          title: "Deploy analytics dashboard",
          desc: "Host on AWS and configure SSL.",
          statusID: "272",
          subTasks: [
            { id: "661", title: "Provision EC2 instance", isDone: true },
            { id: "662", title: "Set up SSL certificate", isDone: true },
          ],
        },
      ],
    },
    {
      id: "108",
      title: "Bug Fix Sprint",
      isSelected: false,
      status: [
        { id: "280", title: "TODO" },
        { id: "281", title: "DOING" },
        { id: "282", title: "DONE" },
      ],
      tasks: [
        {
          id: "570",
          position: 0,
          title: "Compile bug list",
          desc: "Gather all open issues from GitHub and Jira.",
          statusID: "280",
          subTasks: [
            { id: "663", title: "Export GitHub issues", isDone: true },
            { id: "664", title: "Export Jira tickets", isDone: false },
          ],
        },
        {
          id: "571",
          position: 1,
          title: "Prioritize critical bugs",
          desc: "",
          statusID: "280",
          subTasks: [
            { id: "665", title: "Assign severity levels", isDone: false },
            { id: "666", title: "Notify QA team", isDone: false },
          ],
        },
        {
          id: "572",
          position: 0,
          title: "Fix login redirect issue",
          desc: "Users sometimes get stuck on redirect loop.",
          statusID: "281",
          subTasks: [
            { id: "667", title: "Reproduce bug locally", isDone: true },
            { id: "668", title: "Patch redirect logic", isDone: false },
          ],
        },
        {
          id: "573",
          position: 1,
          title: "Resolve API timeout errors",
          desc: "",
          statusID: "281",
          subTasks: [
            { id: "669", title: "Increase request timeout", isDone: true },
            { id: "670", title: "Implement retry logic", isDone: false },
          ],
        },
        {
          id: "574",
          position: 0,
          title: "Close resolved tickets",
          desc: "Verify and close any fixed issues.",
          statusID: "282",
          subTasks: [
            { id: "671", title: "Check QA sign-offs", isDone: true },
            { id: "672", title: "Update release notes", isDone: true },
          ],
        },
      ],
    },
    {
      id: "109",
      title: "Performance Optimization",
      isSelected: false,
      status: [
        { id: "290", title: "TODO" },
        { id: "291", title: "DOING" },
        { id: "292", title: "DONE" },
      ],
      tasks: [
        {
          id: "580",
          position: 0,
          title: "Benchmark current performance",
          desc: "Run load tests and gather metrics.",
          statusID: "290",
          subTasks: [
            { id: "673", title: "Set up JMeter tests", isDone: true },
            { id: "674", title: "Collect baseline metrics", isDone: false },
          ],
        },
        {
          id: "581",
          position: 1,
          title: "Optimize database queries",
          desc: "",
          statusID: "290",
          subTasks: [
            { id: "675", title: "Analyze slow SQL logs", isDone: false },
            { id: "676", title: "Add missing indexes", isDone: false },
          ],
        },
        {
          id: "582",
          position: 0,
          title: "Implement caching layer",
          desc: "Use Redis to cache frequent queries.",
          statusID: "291",
          subTasks: [
            { id: "677", title: "Configure Redis instance", isDone: true },
            { id: "678", title: "Cache product details", isDone: false },
          ],
        },
        {
          id: "583",
          position: 1,
          title: "Minify frontend assets",
          desc: "",
          statusID: "291",
          subTasks: [
            {
              id: "679",
              title: "Configure webpack minification",
              isDone: true,
            },
            { id: "680", title: "Verify bundle sizes", isDone: false },
          ],
        },
        {
          id: "584",
          position: 0,
          title: "Conduct load testing",
          desc: "Ensure 10,000 concurrent users support.",
          statusID: "292",
          subTasks: [
            { id: "681", title: "Script user flows", isDone: true },
            { id: "682", title: "Analyze response times", isDone: true },
          ],
        },
      ],
    },
    {
      id: "110",
      title: "Content Calendar",
      isSelected: false,
      status: [
        { id: "210", title: "IDEAS" },
        { id: "211", title: "WRITING" },
        { id: "212", title: "REVIEW" },
        { id: "213", title: "PUBLISHED" },
      ],
      tasks: [
        {
          id: "310",
          position: 0,
          title: "Brainstorm blog topics",
          desc: "Collect at least 15 ideas",
          statusID: "210",
          subTasks: [
            { id: "420", title: "Research competitors", isDone: true },
            { id: "421", title: "Team brainstorm session", isDone: false },
          ],
        },
        {
          id: "311",
          position: 1,
          title: "Outline case study post",
          desc: "",
          statusID: "210",
          subTasks: [{ id: "422", title: "Gather data", isDone: false }],
        },
        {
          id: "312",
          position: 0,
          title: "Write Q2 newsletter",
          desc: "Include product updates and customer stories",
          statusID: "211",
          subTasks: [
            { id: "423", title: "Draft copy", isDone: true },
            { id: "424", title: "Add images", isDone: false },
          ],
        },
        {
          id: "313",
          position: 0,
          title: "Review style guide",
          desc: "Ensure consistency with new branding",
          statusID: "212",
          subTasks: [
            { id: "425", title: "Check typography", isDone: true },
            { id: "426", title: "Verify color usage", isDone: false },
          ],
        },
        {
          id: "314",
          position: 0,
          title: "Schedule social posts",
          desc: "Use Buffer for automation",
          statusID: "213",
          subTasks: [
            { id: "427", title: "Upload assets", isDone: true },
            { id: "428", title: "Set dates", isDone: true },
          ],
        },
      ],
    },
    {
      id: "120",
      title: "Customer Onboarding",
      isSelected: false,
      status: [
        { id: "220", title: "PLAN" },
        { id: "221", title: "SETUP" },
        { id: "222", title: "TRAIN" },
        { id: "223", title: "LAUNCH" },
      ],
      tasks: [
        {
          id: "320",
          position: 0,
          title: "Define onboarding flow",
          desc: "",
          statusID: "220",
          subTasks: [
            { id: "430", title: "Map user journey", isDone: true },
            { id: "431", title: "Identify key touchpoints", isDone: false },
          ],
        },
        {
          id: "321",
          position: 1,
          title: "Create welcome email templates",
          desc: "",
          statusID: "220",
          subTasks: [
            { id: "432", title: "Design template", isDone: false },
            { id: "433", title: "Write copy", isDone: false },
          ],
        },
        {
          id: "322",
          position: 0,
          title: "Configure user accounts",
          desc: "Set up user roles and permissions",
          statusID: "221",
          subTasks: [
            { id: "434", title: "Create default roles", isDone: true },
            { id: "435", title: "Test login flow", isDone: false },
          ],
        },
        {
          id: "323",
          position: 0,
          title: "Host training webinar",
          desc: "",
          statusID: "222",
          subTasks: [
            { id: "436", title: "Prepare slides", isDone: true },
            { id: "437", title: "Send invites", isDone: true },
          ],
        },
        {
          id: "324",
          position: 0,
          title: "Go-live checks",
          desc: "",
          statusID: "223",
          subTasks: [
            { id: "438", title: "Verify analytics", isDone: true },
            { id: "439", title: "Confirm email deliverability", isDone: true },
          ],
        },
      ],
    },
    {
      id: "130",
      title: "Feature Backlog",
      isSelected: false,
      status: [
        { id: "230", title: "BACKLOG" },
        { id: "231", title: "PRIORITIZED" },
        { id: "232", title: "IN DEV" },
        { id: "233", title: "QA" },
        { id: "234", title: "DONE" },
      ],
      tasks: [
        // BACKLOG (8)
        {
          id: "330",
          position: 0,
          title: "User profile avatars",
          desc: "Allow users to upload image",
          statusID: "230",
          subTasks: [
            { id: "440", title: "Design upload UI", isDone: false },
            { id: "441", title: "Implement storage", isDone: false },
          ],
        },
        {
          id: "350",
          position: 1,
          title: "Social share buttons",
          desc: "",
          statusID: "230",
          subTasks: [
            { id: "450", title: "Design icons", isDone: true },
            { id: "451", title: "Add click tracking", isDone: false },
          ],
        },
        {
          id: "351",
          position: 2,
          title: "Search autocomplete",
          desc: "Suggest as you type",
          statusID: "230",
          subTasks: [{ id: "452", title: "Fetch suggestions", isDone: false }],
        },
        {
          id: "352",
          position: 3,
          title: "RSS feed support",
          desc: "",
          statusID: "230",
          subTasks: [
            { id: "453", title: "Generate XML", isDone: true },
            { id: "454", title: "Validate feed", isDone: false },
          ],
        },
        {
          id: "353",
          position: 4,
          title: "User language prefs",
          desc: "Allow language switching",
          statusID: "230",
          subTasks: [
            { id: "455", title: "Add locale files", isDone: true },
            { id: "456", title: "Persist choice", isDone: false },
          ],
        },
        {
          id: "354",
          position: 5,
          title: "Accessibility audit",
          desc: "",
          statusID: "230",
          subTasks: [{ id: "457", title: "Run axe tool", isDone: false }],
        },
        {
          id: "355",
          position: 6,
          title: "Lazy-load components",
          desc: "",
          statusID: "230",
          subTasks: [{ id: "458", title: "Identify routes", isDone: false }],
        },
        {
          id: "356",
          position: 7,
          title: "Custom error pages",
          desc: "404 & 500",
          statusID: "230",
          subTasks: [
            { id: "459", title: "Design layouts", isDone: true },
            { id: "460", title: "Implement routes", isDone: false },
          ],
        },

        // PRIORITIZED (6)
        {
          id: "331",
          position: 0,
          title: "Two-factor auth",
          desc: "",
          statusID: "231",
          subTasks: [
            { id: "442", title: "Research libraries", isDone: true },
            { id: "443", title: "Select SMS provider", isDone: false },
          ],
        },
        {
          id: "357",
          position: 1,
          title: "Payment gateway integration",
          desc: "",
          statusID: "231",
          subTasks: [
            { id: "461", title: "Evaluate Stripe vs PayPal", isDone: true },
            { id: "462", title: "Implement checkout", isDone: false },
          ],
        },
        {
          id: "358",
          position: 2,
          title: "Email notifications",
          desc: "Transactional mails",
          statusID: "231",
          subTasks: [
            { id: "463", title: "Template design", isDone: false },
            { id: "464", title: "Setup SMTP", isDone: false },
          ],
        },
        {
          id: "359",
          position: 3,
          title: "Profile analytics dashboard",
          desc: "",
          statusID: "231",
          subTasks: [
            { id: "465", title: "Define metrics", isDone: true },
            { id: "466", title: "Build charts", isDone: false },
          ],
        },
        {
          id: "360",
          position: 4,
          title: "Role-based access",
          desc: "",
          statusID: "231",
          subTasks: [
            { id: "467", title: "Define roles", isDone: true },
            { id: "468", title: "Secure routes", isDone: false },
          ],
        },
        {
          id: "361",
          position: 5,
          title: "API rate limiting",
          desc: "",
          statusID: "231",
          subTasks: [
            { id: "469", title: "Implement middleware", isDone: false },
          ],
        },

        // IN DEV (6)
        {
          id: "332",
          position: 0,
          title: "Dark mode toggle",
          desc: "",
          statusID: "232",
          subTasks: [
            { id: "444", title: "Add toggle switch", isDone: true },
            { id: "445", title: "Persist preference", isDone: false },
          ],
        },
        {
          id: "362",
          position: 1,
          title: "Real-time chat",
          desc: "",
          statusID: "232",
          subTasks: [
            { id: "470", title: "Set up WebSocket", isDone: true },
            { id: "471", title: "UI components", isDone: false },
          ],
        },
        {
          id: "363",
          position: 2,
          title: "File import/export",
          desc: "",
          statusID: "232",
          subTasks: [
            { id: "472", title: "CSV parsing", isDone: false },
            { id: "473", title: "Download link", isDone: false },
          ],
        },
        {
          id: "364",
          position: 3,
          title: "Multi-language support",
          desc: "",
          statusID: "232",
          subTasks: [
            { id: "474", title: "UI dropdown", isDone: true },
            { id: "475", title: "Locale loader", isDone: false },
          ],
        },
        {
          id: "365",
          position: 4,
          title: "Push notifications",
          desc: "",
          statusID: "232",
          subTasks: [{ id: "476", title: "Service worker", isDone: false }],
        },
        {
          id: "366",
          position: 5,
          title: "Inline comments",
          desc: "",
          statusID: "232",
          subTasks: [
            { id: "477", title: "Comment UI", isDone: true },
            { id: "478", title: "API endpoints", isDone: false },
          ],
        },

        // QA (5)
        {
          id: "333",
          position: 0,
          title: "GraphQL endpoint",
          desc: "Expose user data via API",
          statusID: "233",
          subTasks: [
            { id: "446", title: "Define schema", isDone: true },
            { id: "447", title: "Write resolvers", isDone: false },
          ],
        },
        {
          id: "367",
          position: 1,
          title: "Load testing",
          desc: "",
          statusID: "233",
          subTasks: [
            { id: "479", title: "Simulate users", isDone: true },
            { id: "480", title: "Report analysis", isDone: false },
          ],
        },
        {
          id: "368",
          position: 2,
          title: "Cross-browser QA",
          desc: "",
          statusID: "233",
          subTasks: [
            { id: "481", title: "Test Chrome", isDone: true },
            { id: "482", title: "Test Safari", isDone: false },
          ],
        },
        {
          id: "369",
          position: 3,
          title: "Accessibility testing",
          desc: "",
          statusID: "233",
          subTasks: [
            { id: "483", title: "Screen reader audit", isDone: false },
          ],
        },
        {
          id: "370",
          position: 4,
          title: "Security audit",
          desc: "",
          statusID: "233",
          subTasks: [{ id: "484", title: "Pen test", isDone: false }],
        },

        // DONE (5)
        {
          id: "334",
          position: 0,
          title: "Performance improvements",
          desc: "",
          statusID: "234",
          subTasks: [
            { id: "448", title: "Lazy‐load images", isDone: true },
            { id: "449", title: "Code splitting", isDone: true },
          ],
        },
        {
          id: "371",
          position: 1,
          title: "Cookie consent banner",
          desc: "",
          statusID: "234",
          subTasks: [
            { id: "485", title: "Design banner", isDone: true },
            { id: "486", title: "Implement logic", isDone: true },
          ],
        },
        {
          id: "372",
          position: 2,
          title: "SEO meta tags",
          desc: "",
          statusID: "234",
          subTasks: [
            { id: "487", title: "Add meta description", isDone: true },
          ],
        },
        {
          id: "373",
          position: 3,
          title: "Favicon & branding",
          desc: "",
          statusID: "234",
          subTasks: [{ id: "488", title: "Create icons", isDone: true }],
        },
        {
          id: "374",
          position: 4,
          title: "Analytics tracking",
          desc: "",
          statusID: "234",
          subTasks: [{ id: "489", title: "Add GA4 script", isDone: true }],
        },
      ],
    },
  ];

  const [boards, setBoards] = useState([...intitialBoards]);
  const [isOpen, setIsOpen] = useState(() => {
    const stored = localStorage.getItem("isOpen");
    return stored === "false" ? false : true; // default to true
  });

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem("isOpen", isOpen);
  }, [isOpen]);

  const [selectedBoard, setSelectedBoard] = useState(null);
  const [filteredColumns, setFilteredColumns] = useState([]);
  const vibrantColors = [
    "#F44336",
    "#FF9800",
    "#9C27B0",
    "#3F51B5",
    "#2196F3",
    "#03A9F4",
    "#009688",
    "#4CAF50",
    "#FF9800",
    "#E91E63",
    "#FFEB3B",
  ];

  // On Mount set selectedBoard to the 0th Board
  useEffect(() => {
    if (boards.length == 0) return;
    setSelectedBoard(boards[0]);
    boards[0].isSelected = true;
  }, []);

  // UPDATE UI i.e. set filtered columns / tasks according to the selectedBoard
  useEffect(() => {
    if (!selectedBoard) {
      setFilteredColumns([]);
      return;
    }
    const cols = selectedBoard.status.map((status) => ({
      id: status.id,
      title: status.title,
      // grab only the tasks that belong in this status
      tasks: selectedBoard.tasks
        .filter((task) => task.statusID === status.id)
        // optional: keep them in position order
        .sort((a, b) => a.position - b.position),
    }));

    setFilteredColumns(cols);
  }, [selectedBoard]);

  // Handles clicking on board from the list of boards
  const selectBoard = (id) => {
    const nwBoard = boards.find((board) => board.id === id);

    setBoards((prevBoards) =>
      prevBoards.map((board) => ({
        ...board,
        isSelected: board.id === id,
      }))
    );

    setSelectedBoard(nwBoard);
  };

  const [newBoardColumns, setNewBoardColumns] = useState([]);
  const newBoardNameRef = useRef(null);
  const newBoardNameRef2 = useRef(null);
  const [newBoardNameError, setNewBoardNameError] = useState(false);
  const [newBoardNameError2, setNewBoardNameError2] = useState(false);

  // CREATE NEW BOARD FUNCTIONS
  const addNewEmptyColumn = () => {
    setNewBoardColumns((prev) => [
      ...prev,
      {
        id: ulid(), // unique identifier
        title: "", // start with an empty title
      },
    ]);
  };

  const handleDiscardBoard = () => {
    setNewBoardNameError(false);
    newBoardNameRef.current.value = "";
    setNewBoardColumns([]);
    document.getElementById("my_modal_29")?.close();
  };
  const handleDiscardBoard2 = () => {
    setNewBoardNameError2(false);
    newBoardNameRef2.current.value = "";
    setNewBoardColumns([]);
    document.getElementById("my_modal_292")?.close();
  };

  const handleSaveNewBoard = () => {
    const rawName = newBoardNameRef.current?.value?.trim() ?? "";
    if (!rawName) {
      setNewBoardNameError(true);
      return;
    }

    // Build status objects
    const status = newBoardColumns.map((col) => ({
      id: col.id,
      title: col.title,
    }));

    // Create the new board, marking it selected
    const newBoard = {
      id: ulid(),
      title: rawName,
      isSelected: true,
      status,
      tasks: [],
    };

    // 1) Update all existing boards to clear selection, then append the new one
    setBoards((prev) => [
      ...prev.map((b) => ({ ...b, isSelected: false })),
      newBoard,
    ]);

    // 2) Directly set your selectedBoard state to the new board
    setSelectedBoard(newBoard);

    // 3) Reset inputs & close
    setNewBoardColumns([]);
    newBoardNameRef.current.value = "";
    setNewBoardNameError(false);
    document.getElementById("my_modal_29")?.close();
  };

  const handleSaveNewBoard2 = () => {
    const rawName = newBoardNameRef2.current?.value?.trim() ?? "";
    if (!rawName) {
      setNewBoardNameError2(true);
      return;
    }

    // Build status objects
    const status = newBoardColumns.map((col) => ({
      id: col.id,
      title: col.title,
    }));

    // Create the new board, marking it selected
    const newBoard = {
      id: ulid(),
      title: rawName,
      isSelected: true,
      status,
      tasks: [],
    };

    // 1) Update all existing boards to clear selection, then append the new one
    setBoards((prev) => [
      ...prev.map((b) => ({ ...b, isSelected: false })),
      newBoard,
    ]);

    // 2) Directly set your selectedBoard state to the new board
    setSelectedBoard(newBoard);

    // 3) Reset inputs & close
    setNewBoardColumns([]);
    newBoardNameRef2.current.value = "";
    setNewBoardNameError2(false);
    document.getElementById("my_modal_292")?.close();
    document.getElementById("my_modal_40")?.close();
  };

  const handleCreateNewBoard = () => {
    handleDiscardBoard();
    const modal = document.getElementById("my_modal_29");
    modal.showModal();
    setNewBoardNameError(false);
    // Wait one tick for the input to be focusable
    setTimeout(() => {
      newBoardNameRef.current?.focus();
    }, 10);
  };
  const handleCreateNewBoard2 = () => {
    handleDiscardBoard2();
    const modal = document.getElementById("my_modal_292");
    modal.showModal();
    setNewBoardNameError2(false);
    // Wait one tick for the input to be focusable
    setTimeout(() => {
      newBoardNameRef2.current?.focus();
    }, 10);
  };

  // DELETE BOARD AND EDIT BOARD
  const nameRef = useRef(null);

  // Local state for editing
  const [editName, setEditName] = useState("");
  const [editCols, setEditCols] = useState([]);

  // When selectedBoard changes, sync into local edit state
  useEffect(() => {
    if (!selectedBoard) return;
    setEditName(selectedBoard.title);
    setEditCols(
      selectedBoard.status.map((s) => ({ id: s.id, title: s.title }))
    );
  }, [selectedBoard]);

  const boardsRef = useRef(null);
  const prevCountRef = useRef(boards.length);

  useEffect(() => {
    const prev = prevCountRef.current;
    const curr = boards.length;

    // Only scroll when we’ve added a board (length increased)
    if (curr > prev) {
      const container = boardsRef.current;
      if (container) {
        container.scrollTop = container.scrollHeight - container.clientHeight;
      }
    }

    // Update ref for next render
    prevCountRef.current = curr;
  }, [boards.length]);

  const handleDeleteBoard = (id) => {
    // 1. Remove the board with the given id
    const updatedBoards = boards.filter((b) => b.id !== id);

    // 2. Update the `isSelected` flags: first board becomes selected (if any)
    const reflagged = updatedBoards.map((b, idx) => ({
      ...b,
      isSelected: idx === 0,
    }));

    // 3. Commit the new boards array
    setBoards(reflagged);

    // 4. Select the first board, or null if none remain
    setSelectedBoard(reflagged[0] || null);

    document.getElementById("my_modal_22").close();
  };

  const handleEditBoard = () => {
    document.getElementById("my_modal_23").showModal();
    // Delay focus until after open
    setTimeout(() => nameRef.current?.focus(), 10);
  };

  const addColumn = () => {
    setEditCols((prev) => [...prev, { id: ulid(), title: "" }]);
  };

  const handleSaveEditBoard = () => {
    // Validate name
    if (!editName.trim()) {
      nameRef.current.focus();
      return;
    }

    // Build new status array
    const newStatus = editCols.map((c) => ({
      id: c.id,
      title: c.title,
    }));

    // Update boards array
    setBoards((prev) =>
      prev.map((b) =>
        b.id === selectedBoard.id
          ? { ...b, title: editName, status: newStatus }
          : b
      )
    );

    // Update selectedBoard object
    setSelectedBoard((b) =>
      b.id === selectedBoard.id
        ? { ...b, title: editName, status: newStatus }
        : b
    );

    // Close modal
    document.getElementById("my_modal_23").close();
  };

  const deleteCol = (idx) => {
    setEditCols((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleDiscardEditBoard = () => {
    if (!selectedBoard) return;

    // 1. Reset local edit form values back to the original board
    setEditName(selectedBoard.title);
    setEditCols(
      selectedBoard.status.map((s) => ({
        id: s.id,
        title: s.title,
      }))
    );

    // 2. Clear any validation error on the board name
    setNewBoardNameError(false);

    // 3. Close the dialog
    document.getElementById("my_modal_23").close();
  };

  // ADD A NEW TASK
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDesc, setNewTaskDesc] = useState("");
  const [newSubtasks, setNewSubtasks] = useState([]);
  const [newTaskStatus, setNewTaskStatus] = useState("");
  const [newTaskTitleError, setNewTaskTitleError] = useState(false);

  const handleAddNewTask = () => {
    setNewTaskStatus(selectedBoard.status[0]?.id ?? "");
    setNewTaskTitleError(false);
    document.getElementById("my_modal_20").showModal();
  };

  const addNewEmptySubtask = () => {
    setNewSubtasks((prev) => [
      ...prev,
      { id: ulid(), title: "", isDone: false },
    ]);
  };

  const handleSaveNewTask = () => {
    // 1. Validate title
    if (newTaskTitle.trim() === "") {
      setNewTaskTitleError(true);
      return;
    }

    // 2. Calculate position based on existing tasks in the same status
    const existingInStatus = selectedBoard.tasks.filter(
      (t) => t.statusID === newTaskStatus
    ).length;
    const position = existingInStatus; // next slot

    // 3. Build the new task
    const newTask = {
      id: ulid(),
      position,
      title: newTaskTitle,
      desc: newTaskDesc,
      statusID: newTaskStatus,
      subTasks: newSubtasks,
    };

    // 4. Append to the correct board
    setBoards((prev) =>
      prev.map((board) =>
        board.id === selectedBoard.id
          ? { ...board, tasks: [...board.tasks, newTask] }
          : board
      )
    );

    // 5. Also update selectedBoard so UI sees the change immediately
    setSelectedBoard((prev) => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));

    // 6. Cleanup & close
    handleDiscardNewTask();
    document.getElementById("my_modal_20")?.close();
  };

  const handleDiscardNewTask = () => {
    setNewTaskTitle("");
    setNewTaskDesc("");
    setNewSubtasks([]);
    setNewTaskStatus(selectedBoard.status[0]?.id ?? "");
    setNewTaskTitleError(false);
    document.getElementById("my_modal_20")?.close();
  };

  // HANDLE TOGGLE SUBTASK isDone

  const handleToggleSubtask = (taskId, subtaskId) => {
    setBoards((prev) =>
      prev.map((board) => {
        if (board.id !== selectedBoard.id) return board;
        return {
          ...board,
          tasks: board.tasks.map((t) =>
            t.id !== taskId
              ? t
              : {
                  ...t,
                  subTasks: t.subTasks.map((s) =>
                    s.id !== subtaskId ? s : { ...s, isDone: !s.isDone }
                  ),
                }
          ),
        };
      })
    );

    setSelectedBoard((b) => ({
      ...b,
      tasks: b.tasks.map((t) =>
        t.id !== taskId
          ? t
          : {
              ...t,
              subTasks: t.subTasks.map((s) =>
                s.id !== subtaskId ? s : { ...s, isDone: !s.isDone }
              ),
            }
      ),
    }));
  };

  // Handle Status change of task
  const onStatusChange = (taskId, newStatusID) => {
    setBoards((prev) =>
      prev.map((board) => {
        if (board.id !== selectedBoard.id) return board;

        // 1. Separate out the task being moved
        const movingTask = board.tasks.find((t) => t.id === taskId);
        if (!movingTask) return board;

        const oldStatus = movingTask.statusID;
        const oldPosition = movingTask.position;

        // 2. Remove it from the array
        let remaining = board.tasks.filter((t) => t.id !== taskId);

        // 3. Re‐index the old status group
        remaining = remaining.map((t) => {
          if (t.statusID === oldStatus && t.position > oldPosition) {
            return { ...t, position: t.position - 1 };
          }
          return t;
        });

        // 4. Compute its new position as the end of the new status group
        const newPosition = remaining.filter(
          (t) => t.statusID === newStatusID
        ).length;

        // 5. Create the moved task
        const updatedTask = {
          ...movingTask,
          statusID: newStatusID,
          position: newPosition,
        };

        // 6. Append it
        const updatedTasks = [...remaining, updatedTask];

        return { ...board, tasks: updatedTasks };
      })
    );

    // Also update selectedBoard in state
    setSelectedBoard((prev) => {
      if (!prev) return prev;
      // Repeat the same logic on prev.tasks
      const movingTask = prev.tasks.find((t) => t.id === taskId);
      const oldStatus = movingTask.statusID;
      const oldPosition = movingTask.position;
      let remaining = prev.tasks.filter((t) => t.id !== taskId);
      remaining = remaining.map((t) =>
        t.statusID === oldStatus && t.position > oldPosition
          ? { ...t, position: t.position - 1 }
          : t
      );
      const newPosition = remaining.filter(
        (t) => t.statusID === newStatusID
      ).length;
      const updatedTask = {
        ...movingTask,
        statusID: newStatusID,
        position: newPosition,
      };
      return { ...prev, tasks: [...remaining, updatedTask] };
    });
  };

  // Handle Task DELETION
  const handleDeleteTask = (taskId) => {
    // console.log(taskId);
    // 1. Remove from the boards array
    setBoards((prev) =>
      prev.map((board) => {
        if (board.id !== selectedBoard.id) return board;
        return {
          ...board,
          tasks: board.tasks.filter((t) => t.id !== taskId),
        };
      })
    );

    // 2. Also update selectedBoard
    setSelectedBoard((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));

    // 3. Close the modal
    document.getElementById("my_modal_25")?.close();
  };

  // EDIT TASK
  // 1) Save edits to an existing task:
  const onSaveTask = (taskId, updatedTask) => {
    // Update the boards array
    setBoards((prev) =>
      prev.map((board) => {
        if (board.id !== selectedBoard.id) return board;
        return {
          ...board,
          tasks: board.tasks.map((t) =>
            t.id === taskId ? { ...t, ...updatedTask } : t
          ),
        };
      })
    );

    // Also update selectedBoard so UI refreshes immediately
    setSelectedBoard((prev) =>
      prev.id !== selectedBoard.id
        ? prev
        : {
            ...prev,
            tasks: prev.tasks.map((t) =>
              t.id === taskId ? { ...t, ...updatedTask } : t
            ),
          }
    );
  };

  //NO BOARDS SCREEN
  if (boards.length === 0)
    return (
      <div className="h-[100vh] flex justify-center items-center">
        <div className="flex justify-center">
          <div className="bg-white dark:bg-[#2b2c36] rounded-xl shadow-lg p-8 max-w-md w-full text-center hover:shadow-2xl transition-shadow duration-200">
            <div className="flex justify-center items-center">
              {theme === "light" && (
                <img
                  src="logo-dark.svg"
                  alt="Logo"
                  className="mx-auto mb-6 w-44"
                />
              )}
              {theme !== "light" && (
                <img
                  src="logo-light.svg"
                  alt="Logo"
                  className="mx-auto mb-6 w-44"
                />
              )}
              <label className="swap swap-rotate size-1 bottom-3">
                {/* this hidden checkbox controls the state */}
                <input
                  type="checkbox"
                  className="theme-controller"
                  value="synthwave"
                  onClick={toggleTheme}
                />
                {/* moon icon */}
                <svg
                  className="swap-on h-9 w-9 fill-current text-gray-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 30 30"
                >
                  <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                </svg>
                {/* sun icon */}
                <svg
                  className="swap-off h-9 w-9 fill-current text-gray-300"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 30 30"
                >
                  <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                </svg>
              </label>
            </div>
            <div className="flex justify-center items-center">
              <img
                src="noBoard.svg"
                alt="No boards"
                className="mx-auto mb-6 w-58"
              />
            </div>
            <h2 className="text-2xl font-bold mb-1 text-gray-700 dark:text-white">
              No Boards to display!!!
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Get started by creating a new board. Click below!
            </p>

            <button
              onClick={handleCreateNewBoard}
              className="
        cursor-pointer w-full inline-flex items-center justify-center
        px-6 py-3 rounded-lg
        bg-[#6460c7] text-white font-medium
        hover:bg-[#7976da] transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6460c7]
      "
            >
              <Icon path={mdiViewDashboardVariant} size={1} className="mr-2" />
              <Icon path={mdiPlus} size={1} className="mr-2" />
              Create New Board
            </button>
            {/* Add New Board Modal */}
            <dialog id="my_modal_29" className="modal">
              <div className="modal-box bg-white dark:bg-[#2b2c36]">
                <div>
                  <div className="text-left text-black dark:text-white heading font-bold text-lg">
                    Add New Board
                  </div>
                  <div className="my-4">
                    <div className="text-left subheading text-xs font-bold text-[#818ea2] dark:text-white mb-2">
                      Board Name
                    </div>
                    <input
                      onChange={() => {
                        if (newBoardNameError) setNewBoardNameError(false);
                      }}
                      ref={newBoardNameRef}
                      type="text"
                      placeholder="e.g. Web Design"
                      className=" input w-full 
                     dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white
                     focus:outline-0 focus:border-2"
                    />
                    {newBoardNameError && (
                      <p className="text-red-500 text-xs mt-1 font-light">
                        board name can't be empty!!!
                      </p>
                    )}
                  </div>
                  <div className="text-left mb-2 subheading text-xs font-bold text-[#818ea2] dark:text-white">
                    Board Columns
                  </div>

                  {/* Render any existing new columns */}
                  {newBoardColumns.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {newBoardColumns.map((col, idx) => (
                        <div
                          key={col.id}
                          className="flex items-center space-x-2"
                        >
                          {/* Title input */}
                          <input
                            type="text"
                            value={col.title}
                            onChange={(e) => {
                              const updated = [...newBoardColumns];
                              updated[idx] = {
                                ...col,
                                title: e.target.value,
                              };
                              setNewBoardColumns(updated);
                            }}
                            placeholder="Column Title"
                            className="input input-bordered flex-1
                            bg-white dark:bg-[#20212c] dark:placeholder:text-gray-400 focus:border-gray-400 text-black dark:text-white
                            focus:outline-0 focus:border-2"
                          />

                          {/* Delete icon */}
                          <button
                            type="button"
                            onClick={() => {
                              setNewBoardColumns((prev) =>
                                prev.filter((_, i) => i !== idx)
                              );
                            }}
                            className="w-fit btn btn-square btn-ghost text-gray-400 dark:text-gray-500 hover:text-red-500 bg-transparent border-0 shadow-none"
                          >
                            <Icon path={mdiDelete} size={1} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    onClick={addNewEmptyColumn}
                    className="mt-2 mb-3 btn w-full rounded-md border-0 shadow-none hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                  >
                    <Icon
                      path={mdiPlus}
                      size={0.6}
                      className="left-1 relative"
                    />
                    Add Column
                  </div>
                  <div className="flex justify-between">
                    <div
                      onClick={handleSaveNewBoard}
                      className="btn w-full shadow-none rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff]"
                    >
                      Save Changes
                    </div>
                  </div>
                </div>
              </div>
              <form method="dialog" className="modal-backdrop">
                <button>close</button>
              </form>
            </dialog>
          </div>
        </div>
      </div>
    );

  return (
    <div className="bg-[#f2f6fd] dark:bg-[#20212c] flex flex-col w-screen h-screen">
      <div className="NAV flex bg-white dark:bg-[#2b2c36] pl-1 w-full">
        <div className="logo pl-10 pr-20 py-5 hidden md:block">
          {theme === "light" ? (
            <img src="./logo-dark.svg" alt="" />
          ) : (
            <img src="./logo-light.svg" alt="" />
          )}
        </div>
        <div className="md:hidden flex justify-center items-center ml-3 mr-2 my-5">
          <img src="logo-mobile.svg" alt="" />
        </div>
        <div className="actions flex justify-between items-center pl-4 pr-5 w-full">
          {/* TITLE and floating board */}
          <div className="flex items-center">
            {selectedBoard && (
              <div className="boardName text-black dark:text-white font-semibold text-xl md:text-2xl">
                {" "}
                {selectedBoard.title}{" "}
              </div>
            )}
            {/* FLOATING BOARDS */}
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <button
              className="btn relative top-[1px] border-0 bg-transparent shadow-none px-1 md:hidden text-[#6460c7]"
              onClick={() => document.getElementById("my_modal_40").showModal()}
            >
              <Icon path={mdiChevronDown} size={0.85} />
            </button>
            <dialog id="my_modal_40" className="modal">
              <div className="modal-box pt-1 flex flex-1 overflow-auto p-0 bg-white dark:bg-[#2b2c36] w-fit">
                <div className="flex flex-1 overflow-auto">
                  <div className="left2 md:hidden flex flex-col overflow-auto">
                    {/* OPEN SIDEBAR PART */}
                    {/* Drawer panel */}
                    <div
                      className={`justify-between
           left-0 top-15 w-60 bg-transparent border-t-[1px] border-[#f2f6fd]
          transition-transform duration-300 ease-in-out pb-3 
          z-51
          flex flex-col flex-1 overflow-aut0`}
                    >
                      <div className="my-3 heading flex justify-center items-center text-[#828fa3] text-sm font-semibold tracking-widest">
                        ALL BOARDS ( {boards.length} )
                      </div>

                      {/* ALL BOARS HERE */}
                      <div
                        ref={boardsRef}
                        className="boards overflow-y-auto border-y-[1px] border-[#f2f6fd] flex flex-col flex-1"
                      >
                        {boards.map((board, index) => (
                          <div
                            onClick={() => {
                              document.getElementById("my_modal_40").close();
                            }}
                            key={index}
                            className="pr-10 flex"
                          >
                            <div
                              onClick={() => selectBoard(board.id)}
                              className={`flex justify-start btn border-0 shadow-none cursor-pointer rounded-r-full py-7 w-50 font-normal text-[16px]
              ${
                board.isSelected
                  ? "bg-[#6460c7] text-white"
                  : "bg-transparent hover:bg-[#efeff9] dark:hover:bg-[#fff] text-[#828fa3] hover:text-[#6469d1]"
              }
              `}
                            >
                              <Icon
                                path={mdiViewDashboardVariantOutline}
                                size={1}
                                className="flex-shrink-0"
                              />
                              {/* Below word is wrapping */}
                              <div className="truncate">{board.title}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-0 createBoard px-7 pt-3 flex justify-center">
                        {/* Open the modal using document.getElementById('ID').showModal() method */}
                        <div
                          onClick={handleCreateNewBoard2}
                          className="
                text-[#6460c7] cursor-pointer px-3 rounded-md
                btn bg-transparent hover:bg-[#6460c7] hover:text-white border-0 shadow-none flex items-center"
                        >
                          <Icon path={mdiViewDashboardVariant} size={1} />
                          <div className="flex justify-center items-center">
                            <Icon path={mdiPlus} size={1} />
                            <span className="w-full text-lg font-normal">
                              Create New Board
                            </span>
                          </div>
                        </div>
                        {/* Add New Board */}
                        <dialog id="my_modal_292" className="modal">
                          <div className="modal-box bg-white dark:bg-[#2b2c36]">
                            <div>
                              <div className="heading font-bold text-lg text-black dark:text-white">
                                Add New Board
                              </div>
                              <div className="my-4">
                                <div className="subheading text-xs font-bold text-[#818ea2] mb-2 dark:text-white ">
                                  Board Name
                                </div>
                                <input
                                  onChange={() => {
                                    if (newBoardNameError2)
                                      setNewBoardNameError2(false);
                                  }}
                                  ref={newBoardNameRef2}
                                  type="text"
                                  placeholder="e.g. Web Design"
                                  className="input w-full
                                  dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white
                                  focus:outline-0 focus:border-2"
                                />
                                {newBoardNameError && (
                                  <p className="text-red-500 text-xs mt-1 font-light">
                                    board name can't be empty!!!
                                  </p>
                                )}
                              </div>
                              <div className="mb-2 subheading text-xs font-bold text-[#818ea2] dark:text-white ">
                                Board Columns
                              </div>

                              {/* Render any existing new columns */}
                              {newBoardColumns.length > 0 && (
                                <div className="space-y-2 mb-4">
                                  {newBoardColumns.map((col, idx) => (
                                    <div
                                      key={col.id}
                                      className="flex items-center space-x-2"
                                    >
                                      {/* Title input */}
                                      <input
                                        type="text"
                                        value={col.title}
                                        onChange={(e) => {
                                          const updated = [...newBoardColumns];
                                          updated[idx] = {
                                            ...col,
                                            title: e.target.value,
                                          };
                                          setNewBoardColumns(updated);
                                        }}
                                        placeholder="Column Title"
                                        className="input input-bordered flex-1
                                        dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white
                     focus:outline-0 focus:border-2"
                                      />

                                      {/* Delete icon */}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setNewBoardColumns((prev) =>
                                            prev.filter((_, i) => i !== idx)
                                          );
                                        }}
                                        className="w-fit btn btn-square btn-ghost text-gray-400 hover:text-red-500 bg-transparent border-0 shadow-none"
                                      >
                                        <Icon path={mdiDelete} size={1} />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div
                                onClick={addNewEmptyColumn}
                                className="mt-2 mb-3 btn w-full rounded-md border-0 shadow-none hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                              >
                                <Icon
                                  path={mdiPlus}
                                  size={0.6}
                                  className="left-1 relative"
                                />
                                Add Column
                              </div>
                              <div className="flex justify-between">
                                <div
                                  onClick={handleSaveNewBoard2}
                                  className="btn w-full rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff] shadow-none"
                                >
                                  Save Changes
                                </div>
                              </div>
                            </div>
                          </div>
                          <form method="dialog" className="modal-backdrop">
                            <button>close</button>
                          </form>
                        </dialog>
                      </div>
                      <div className="px-2 mt-3 ">
                        <div className="theme p-3 rounded-xl text-[#828fa3] bg-[#f2f6fd] dark:bg-[#20212c] flex justify-center items-center">
                          <Icon path={mdiWhiteBalanceSunny} size={1} />
                          <input
                            onChange={toggleTheme}
                            type="checkbox"
                            defaultChecked
                            className="border-0 toggle mx-5 bg-[#635fc7] checked:bg-[#635fc7] hover:bg-[#b1afe3] text-white"
                          />
                          <img src="./icon-dark-theme.svg" alt="" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <form method="dialog" className="modal-backdrop">
                <button>close</button>
              </form>
            </dialog>
          </div>

          <div className="flex">
            {selectedBoard?.status.length > 0 && (
              <div className="rightButtons flex justify-between items-center">
                {/* Open the modal using document.getElementById('ID').showModal() method */}
                <div
                  onClick={handleAddNewTask}
                  className="cursor-pointer btn border-0  py-2 md:pl-3 md:pr-5 rounded-full bg-[#6460c7] hover:bg-[#7d7acf] text-white shadow-none"
                >
                  <Icon path={mdiPlusThick} size={0.8} />
                  <div className="text-lg hidden md:block">Add New Task</div>
                  <div className="text-lg md:hidden">Task</div>
                </div>
                {/* ADD TASK DIALOG */}
                <dialog id="my_modal_20" className="modal">
                  <div className="modal-box bg-white dark:bg-[#2b2c36]">
                    <div>
                      <div className="heading font-bold text-lg text-black dark:text-white">
                        Add New Task
                      </div>
                      <div className="my-4">
                        <div className="subheading text-xs font-bold text-[#818ea2] dark:text-white mb-2">
                          Title
                        </div>
                        <input
                          type="text"
                          placeholder="e.g. Take a tea break"
                          value={newTaskTitle}
                          className="input w-full
                          dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white focus:outline-0 focus:border-2"
                          onChange={(e) => {
                            setNewTaskTitle(e.target.value);
                            if (e.target.value.trim() !== "")
                              setNewTaskTitleError(false);
                          }}
                        />
                        {newTaskTitleError && (
                          <p className="text-red-500 text-xs mt-1 font-light">
                            Task title can't be empty!
                          </p>
                        )}
                      </div>
                      <div className="my-4">
                        <div className="subheading text-xs font-bold text-[#818ea2] dark:text-white mb-2">
                          Description
                        </div>
                        <input
                          type="text"
                          value={newTaskDesc}
                          onChange={(e) => setNewTaskDesc(e.target.value)}
                          placeholder="e.g. It's always good to take a break."
                          className="input w-full
                          dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white focus:outline-0 focus:border-2"
                        />
                      </div>
                      <div className="mb-2 subheading text-xs font-bold text-[#818ea2] dark:text-white">
                        Subtasks
                      </div>

                      {/* Render new Subtasks */}
                      {newSubtasks.length > 0 && (
                        <div className="space-y-2 mb-4">
                          {newSubtasks.map((col, idx) => (
                            <div
                              key={col.id}
                              className="flex items-center space-x-2"
                            >
                              <input
                                type="text"
                                value={col.title}
                                onChange={(e) => {
                                  const updated = [...newSubtasks];
                                  updated[idx] = {
                                    ...col,
                                    title: e.target.value,
                                  };
                                  setNewSubtasks(updated);
                                }}
                                placeholder="Subtask Title"
                                className="input input-bordered flex-1
                                dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white
                                focus:outline-0 focus:border-2"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setNewSubtasks((prev) =>
                                    prev.filter((_, i) => i !== idx)
                                  )
                                }
                                className="w-fit btn btn-square btn-ghost text-gray-400 hover:text-red-500 bg-transparent border-0 shadow-none dark:text-gray-500"
                              >
                                <Icon path={mdiDelete} size={1} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div
                        onClick={addNewEmptySubtask}
                        className="mt-2 mb-3 btn w-full rounded-md border-0 shadow-none hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                      >
                        <Icon
                          path={mdiPlus}
                          size={0.6}
                          className="left-1 relative"
                        />
                        Add New Subtask
                      </div>
                      <div className="mt-5 mb-3">
                        <label className="block text-xs font-semibold text-[#818ea2] dark:text-white mb-2">
                          Current Status
                        </label>
                        <select
                          value={newTaskStatus}
                          onChange={(e) => setNewTaskStatus(e.target.value)}
                          className="select w-full border-1 border-[#433eb1] text-sm cursor-pointer
                          dark:placeholder:text-gray-400 bg-white dark:bg-[#2b2c36] focus:border-gray-400 text-black dark:text-white focus:outline-0"
                        >
                          {selectedBoard?.status.map((status) => (
                            <option key={status.id} value={status.id}>
                              {status.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex justify-between mt-5">
                        <div
                          onClick={handleDiscardNewTask}
                          className="btn w-[48%] rounded-md border-0 bg-gray-400 hover:bg-[#b2b5bc] text-[#fff] shadow-none"
                        >
                          Discard Changes
                        </div>
                        <div
                          onClick={handleSaveNewTask}
                          className="btn w-[48%] rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff] shadow-none"
                        >
                          Save Changes
                        </div>
                      </div>
                    </div>
                  </div>
                  <form method="dialog" className="modal-backdrop">
                    <button>close1</button>
                  </form>
                </dialog>
              </div>
            )}
            <div className="dropdown dropdown-end ml-3">
              {/* Trigger */}
              <label
                tabIndex={0}
                className="cursor-pointer text-gray-500 dark:hover:text-white rounded-full btn border-0 shadow-none bg-transparent px-0"
              >
                <Icon
                  className="hover:bg-gray-100 dark:hover:bg-gray-600 rounded-full p-1"
                  path={mdiMenu}
                  size={1.5}
                />
              </label>

              {/* Menu */}
              <div className="dropdown-content menu p-2 shadow bg-white dark:bg-[#2b2c36] rounded-box w-40">
                <div>
                  <button
                    onClick={handleEditBoard}
                    className="btn bg-transparent text-black dark:text-gray-300 hover:bg-[#f2f6fd] 
                    dark:hover:bg-[#42414e] dark:hover:text-white
                    border-0 shadow-none w-full"
                  >
                    Edit Board
                  </button>
                </div>
                <div>
                  <button
                    onClick={() =>
                      document.getElementById("my_modal_22").showModal()
                    }
                    className="btn bg-transparent hover:bg-[#f2f6fd] border-0 shadow-none text-red-500
                    dark:hover:bg-[#42414e]  w-full"
                  >
                    Delete Board
                  </button>
                </div>
              </div>
            </div>

            {/* EDIT DIALOG */}
            <dialog id="my_modal_23" className="modal">
              <div className="modal-box bg-white dark:bg-[#2b2c36]">
                <h3 className="font-bold text-lg text-black dark:text-white">
                  Edit Board
                </h3>

                {/* Board Name */}
                <div className="mt-4">
                  <label className="block text-xs font-bold text-gray-500 mb-1 dark:text-white">
                    Board Name
                  </label>
                  <input
                    ref={nameRef}
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Board name"
                    className="input w-full 
                    dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white focus:outline-0 focus:border-2"
                  />
                </div>

                {/* Columns */}
                <div className="mt-4">
                  <label className="block text-xs font-bold text-gray-500 mb-1 dark:text-white">
                    Board Columns
                  </label>

                  <div className="space-y-2">
                    {editCols.map((col, idx) => (
                      <div key={col.id} className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={col.title}
                          onChange={(e) => {
                            const updated = [...editCols];
                            updated[idx].title = e.target.value;
                            setEditCols(updated);
                          }}
                          placeholder="Column title"
                          className="input flex-1 input-bordered
                          dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white focus:outline-0 focus:border-2"
                        />
                        <button
                          type="button"
                          onClick={() => deleteCol(idx)}
                          className="w-fit btn btn-square btn-ghost text-gray-400 hover:text-red-500 bg-transparent border-0 shadow-none dark:text-gray-500"
                        >
                          <Icon path={mdiDelete} size={1} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={addColumn}
                    className="my-5 btn shadow-none w-full rounded-md border-0 hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                  >
                    <Icon
                      path={mdiPlus}
                      size={0.6}
                      className="left-1 relative"
                    />
                    Add Column
                  </button>
                </div>

                <div className="flex justify-between">
                  <div
                    onClick={handleDiscardEditBoard}
                    className="shadow-none btn w-[48%] rounded-md border-0 bg-gray-400 hover:bg-[#b2b5bc] text-[#fff]"
                  >
                    Discard Changes
                  </div>
                  <div
                    onClick={handleSaveEditBoard}
                    className="shadow-none btn w-[48%] rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff]"
                  >
                    Save Changes
                  </div>
                </div>
              </div>

              <form method="dialog" className="modal-backdrop">
                <button />
              </form>
            </dialog>
            {/* DELETE DIALOG */}
            <dialog id="my_modal_22" className="modal">
              <div className="modal-box bg-white dark:bg-[#2b2c36]">
                <h3 className="font-semibold text-lg text-red-500">
                  Delete this board?
                </h3>
                <div className="leading-relaxed text-[#8b97aa] text-sm mt-5 mb-7 dark:text-gray-200">
                  Are you sure you want to delete "
                  <span className="font-bold text-md">
                    {selectedBoard?.title}
                  </span>
                  " board? This action will remove all columns and tasks and
                  cannot be reversed!!!
                </div>
                <div className="flex justify-between">
                  <div
                    onClick={() => handleDeleteBoard(selectedBoard.id)}
                    className="shadow-none btn w-[48%] rounded-md border-0 bg-red-500 hover:bg-red-400 text-[#fff]"
                  >
                    Yes, Delete!!!
                  </div>
                  <div
                    onClick={() => {
                      document.getElementById("my_modal_22").close();
                    }}
                    className="shadow-none btn w-[48%] rounded-md border-0 bg-[#d8d7f1] hover:bg-[#e1e0f8] text-[#6561c8]"
                  >
                    No, thanks.
                  </div>
                </div>
              </div>
              <form method="dialog" className="modal-backdrop">
                <button>close</button>
              </form>
            </dialog>

            {/* PROFILE PICTURE */}
            {/* <div className="dropdown dropdown-end ml-3">
              <label
                tabIndex={0}
                className="cursor-pointer text-gray-500 dark:hover:text-white rounded-full btn border-0 shadow-none bg-transparent px-0 size-10"
              >
                <img className="rounded-full" src="squirtel.png" alt="" />
              </label>

              <div className="dropdown-content menu shadow bg-[#6460c7] text-white dark:bg-gray-700 rounded-box px-4 py-3">
                <div className="logout hover:underline hover:cursor-pointer">Logout</div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
      <div className="main flex flex-1 overflow-auto">
        <div className="left hidden md:flex flex-col overflow-auto">
          {/* OPEN SIDEBAR PART */}
          {!isOpen && (
            <button
              className={`absolute
             top-124 w-16 left-0 z-50 bg-[#635fc7] hover:bg-[#736fda] text-white hover:text-[#f2f6fd] px-5 py-7 rounded-r-full shadow
          transition-transform duration-300 ease-in-out 
          flex justify-center items-center btn
          ${isOpen ? "translate-x-full" : "-translate-x-0"}
          tooltip tooltip-right border-0
          `}
              data-tip="show sidebar"
              onClick={() => setIsOpen(true)}
            >
              <Icon path={mdiEyeArrowRightOutline} size={1} />
            </button>
          )}

          {/* Drawer panel */}
          <div
            className={`justify-between
           left-0 top-15 w-60 bg-white dark:bg-[#2b2c36] border-t-[1px] border-[#f2f6fd]
          transition-transform duration-300 ease-in-out pb-5 
          ${isOpen ? "translate-x-0" : "-translate-x-full hidden"}
          z-51
          flex flex-col flex-1 overflow-auto`}
          >
            <div className="my-3 heading flex justify-center items-center text-[#828fa3] text-sm font-semibold tracking-widest">
              ALL BOARDS ( {boards.length} )
            </div>

            {/* ALL BOARS HERE */}
            <div
              ref={boardsRef}
              className="boards overflow-y-auto border-y-[1px] border-[#f2f6fd] flex flex-col flex-1
              [scrollbar-width:thick] 
             [scrollbar-color:#888_#f0f0f0] 
             dark:[scrollbar-color:#444_#1a1a1a]"
            >
              {boards.map((board, index) => (
                <div key={index} className="pr-10 flex">
                  <div
                    onClick={() => selectBoard(board.id)}
                    className={`flex justify-start btn border-0 shadow-none cursor-pointer rounded-r-full py-7 w-50 font-normal text-[16px]
              ${
                board.isSelected
                  ? "bg-[#6460c7] text-white"
                  : "bg-transparent hover:bg-[#efeff9] dark:hover:bg-[#fff] text-[#828fa3] hover:text-[#6469d1]"
              }
              `}
                  >
                    <Icon
                      path={mdiViewDashboardVariantOutline}
                      size={1}
                      className="flex-shrink-0"
                    />
                    {/* Below word is wrapping */}
                    <div className="truncate">{board.title}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lower">
              <div className="mt-0 createBoard px-7 my-3 pt-3 flex justify-center">
                {/* Open the modal using document.getElementById('ID').showModal() method */}
                <div
                  onClick={handleCreateNewBoard}
                  className="
                text-[#6460c7] cursor-pointer px-3 rounded-md
                btn bg-transparent hover:bg-[#6460c7] hover:text-white border-0 shadow-none flex items-center"
                >
                  <Icon path={mdiViewDashboardVariant} size={1} />
                  <div className="flex justify-center items-center">
                    <Icon path={mdiPlus} size={1} />
                    <span className="w-full text-lg font-normal">
                      Create New Board
                    </span>
                  </div>
                </div>
                {/* Add New Board */}
                <dialog id="my_modal_29" className="modal">
                  <div className="modal-box bg-white dark:bg-[#2b2c36]">
                    <div>
                      <div className="heading font-bold text-lg text-black dark:text-white">
                        Add New Board
                      </div>
                      <div className="my-4">
                        <div className="subheading text-xs font-bold text-[#818ea2] mb-2 dark:text-white">
                          Board Name
                        </div>
                        <input
                          onChange={() => {
                            if (newBoardNameError) setNewBoardNameError(false);
                          }}
                          ref={newBoardNameRef}
                          type="text"
                          placeholder="e.g. Web Design"
                          className="input w-full
                          dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white
                     focus:outline-0 focus:border-2"
                        />
                        {newBoardNameError && (
                          <p className="text-red-500 text-xs mt-1 font-light">
                            board name can't be empty!!!
                          </p>
                        )}
                      </div>
                      <div className="mb-2 subheading text-xs font-bold text-[#818ea2] dark:text-white">
                        Board Columns
                      </div>

                      {/* Render any existing new columns */}
                      {newBoardColumns.length > 0 && (
                        <div className="space-y-2 mb-4">
                          {newBoardColumns.map((col, idx) => (
                            <div
                              key={col.id}
                              className="flex items-center space-x-2"
                            >
                              {/* Title input */}
                              <input
                                type="text"
                                value={col.title}
                                onChange={(e) => {
                                  const updated = [...newBoardColumns];
                                  updated[idx] = {
                                    ...col,
                                    title: e.target.value,
                                  };
                                  setNewBoardColumns(updated);
                                }}
                                placeholder="Column Title"
                                className="input input-bordered flex-1
                                dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white
                     focus:outline-0 focus:border-2"
                              />

                              {/* Delete icon */}
                              <button
                                type="button"
                                onClick={() => {
                                  setNewBoardColumns((prev) =>
                                    prev.filter((_, i) => i !== idx)
                                  );
                                }}
                                className="w-fit btn btn-square btn-ghost text-gray-400 hover:text-red-500 bg-transparent border-0 shadow-none"
                              >
                                <Icon path={mdiDelete} size={1} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div
                        onClick={addNewEmptyColumn}
                        className="mt-2 mb-3 btn w-full rounded-md border-0 shadow-none hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                      >
                        <Icon
                          path={mdiPlus}
                          size={0.6}
                          className="left-1 relative"
                        />
                        Add Column
                      </div>
                      <div className="flex justify-between">
                        <div
                          onClick={handleSaveNewBoard}
                          className="btn w-full rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff] shadow-none"
                        >
                          Save Changes
                        </div>
                      </div>
                    </div>
                  </div>
                  <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                  </form>
                </dialog>
              </div>

              <div className="px-2">
                <div className="theme p-3 rounded-xl text-[#828fa3] bg-[#f2f6fd] dark:bg-[#20212c] flex justify-center items-center">
                  <Icon path={mdiWhiteBalanceSunny} size={1} />
                  <input
                    onChange={toggleTheme}
                    type="checkbox"
                    defaultChecked
                    className="border-0 toggle mx-5 bg-[#635fc7] checked:bg-[#635fc7] hover:bg-[#b1afe3] text-white"
                  />
                  <img src="./icon-dark-theme.svg" alt="" />
                </div>
              </div>

              <button
                className="btn border-0 shadow-none text-[#828fa3] hover:text-[#6469d1] cursor-pointer bg-transparent hover:bg-[#efeff9] dark:hover:bg-[#fff] p-3 py-7 pr-20 flex items-center rounded-r-full mt-5"
                onClick={() => setIsOpen(false)}
              >
                <Icon path={mdiEyeOffOutline} className="ml-2" size={0.8} />
                <span className="text-md font-bold">Hide Sidebar</span>
              </button>
            </div>
          </div>
        </div>
        <div
          className="right flex flex-1 overflow-auto bg-[#f2f6fd] dark:bg-[#20212c]
        [scrollbar-width:thick] 
             [scrollbar-color:#888_#f0f0f0] 
             dark:[scrollbar-color:#444_#1a1a1a]"
        >
          {/* NO COLUMNS ARE THERE */}
          {selectedBoard?.status.length === 0 && (
            <div className="hidden lg:flex justify-center bg-white dark:bg-[#2b2c36] w-[750px] h-fit rounded-lg mx-auto my-auto">
              {/* Left: Image */}
              <div className="flex-1 bg-[url('bg.png')] bg-contain rounded-l-xl"></div>

              {/* Right: Content */}
              <div className="p-4 w-[50%] flex flex-col justify-between">
                <div>
                  <div className="flex items-center">
                    <img
                      src="logo-mobile.svg"
                      className="h-5 bottom-[2px] relative w-4 mr-1"
                      alt=""
                    />
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                      No Columns Defined Yet!!!
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-100 text-md my-5">
                    Columns are the “<span className="font-bold">statuses</span>
                    ” of your workflow—think of them as stages like “
                    <span className="font-bold">To Do</span>,” “
                    <span className="font-bold">In Progress</span>,” or “
                    <span className="font-bold">Done.</span>” They group your
                    tasks by where they are in the process. Add a column to
                    start organizing your work!
                  </p>
                  <p className="text-black dark:text-gray-200">
                    Click below to add column(s).
                  </p>
                </div>
                <div>
                  <div
                    onClick={handleEditBoard}
                    className="cursor-pointer w-full my-5 btn border-0 flex justify-center items-center mr-5 rounded-lg bg-[#6460c7] hover:bg-[#7571d0] text-white shadow-none"
                  >
                    <div className="text-lg">Edit Board</div>
                  </div>
                  <dialog id="my_modal_23" className="modal">
                    <div className="modal-box">
                      <h3 className="font-bold text-lg text-black dark:text-white">
                        Edit Board
                      </h3>

                      {/* Board Name */}
                      <div className="mt-4">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">
                          Board Name
                        </label>
                        <input
                          ref={nameRef}
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="Board name"
                          className="input w-full"
                        />
                      </div>

                      {/* Columns */}
                      <div className="mt-4">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">
                          Board Columns
                        </label>

                        <div className="space-y-2">
                          {editCols.map((col, idx) => (
                            <div
                              key={col.id}
                              className="flex items-center space-x-2"
                            >
                              <input
                                type="text"
                                value={col.title}
                                onChange={(e) => {
                                  const updated = [...editCols];
                                  updated[idx].title = e.target.value;
                                  setEditCols(updated);
                                }}
                                placeholder="Column title"
                                className="input flex-1 input-bordered"
                              />
                              <button
                                type="button"
                                onClick={() => deleteCol(idx)}
                                className="btn btn-square btn-ghost text-gray-400 hover:text-red-500 bg-transparent border-0 shadow-none"
                              >
                                <Icon path={mdiDelete} size={1} />
                              </button>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={addColumn}
                          className="my-5 btn shadow-none w-full rounded-md border-0 hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                        >
                          <Icon
                            path={mdiPlus}
                            size={0.6}
                            className="left-1 relative"
                          />
                          Add Column
                        </button>
                      </div>

                      <div className="flex justify-between">
                        <div
                          onClick={handleDiscardEditBoard}
                          className="btn w-[48%] rounded-md border-0 bg-gray-400 hover:bg-[#b2b5bc] text-[#fff]"
                        >
                          Discard Changes
                        </div>
                        <div
                          onClick={handleSaveEditBoard}
                          className="btn w-[48%] rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff]"
                        >
                          Save Changes
                        </div>
                      </div>
                    </div>

                    <form method="dialog" className="modal-backdrop">
                      <button />
                    </form>
                  </dialog>
                </div>
              </div>
            </div>
          )}
          {/* SMALL SCREEN NO COLUMNS SCREEN */}
          {selectedBoard?.status.length === 0 && (
            <div className="flex lg:hidden justify-center bg-white dark:bg-[#2b2c36] h-fit rounded-lg mx-auto my-auto">
              {/* Right: Content */}
              <div className="p-4 w-[80vw] md:w-[60vw] flex flex-col justify-between">
                <div>
                  <div className="flex items-center">
                    <img
                      src="logo-mobile.svg"
                      className="h-5 bottom-[2px] relative w-4 mr-1"
                      alt=""
                    />
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                      No Columns Defined Yet!!!
                    </h3>
                  </div>
                  <p className="text-gray-600 text-md my-5 dark:text-gray-100">
                    Columns are the “<span className="font-bold">statuses</span>
                    ” of your workflow—think of them as stages like “
                    <span className="font-bold">To Do</span>,” “
                    <span className="font-bold">In Progress</span>,” or “
                    <span className="font-bold">Done.</span>” They group your
                    tasks by where they are in the process. Add a column to
                    start organizing your work!
                  </p>
                  <p className="text-black dark:text-gray-200">
                    Click below to add column(s).
                  </p>
                </div>
                <div>
                  <div
                    onClick={handleEditBoard}
                    className="cursor-pointer w-full my-5 btn border-0 flex justify-center items-center mr-5 rounded-lg bg-[#6460c7] hover:bg-[#7571d0] text-white shadow-none"
                  >
                    <div className="text-lg">Edit Board</div>
                  </div>
                  <dialog id="my_modal_23" className="modal">
                    <div className="modal-box">
                      <h3 className="font-bold text-lg ">Edit Board</h3>

                      {/* Board Name */}
                      <div className="mt-4">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">
                          Board Name
                        </label>
                        <input
                          ref={nameRef}
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="Board name"
                          className="input w-full"
                        />
                      </div>

                      {/* Columns */}
                      <div className="mt-4">
                        <label className="block text-xs font-semibold text-gray-500 mb-1">
                          Board Columns
                        </label>

                        <div className="space-y-2">
                          {editCols.map((col, idx) => (
                            <div
                              key={col.id}
                              className="flex items-center space-x-2"
                            >
                              <input
                                type="text"
                                value={col.title}
                                onChange={(e) => {
                                  const updated = [...editCols];
                                  updated[idx].title = e.target.value;
                                  setEditCols(updated);
                                }}
                                placeholder="Column title"
                                className="input flex-1 input-bordered"
                              />
                              <button
                                type="button"
                                onClick={() => deleteCol(idx)}
                                className="btn btn-square btn-ghost text-gray-400 hover:text-red-500 bg-transparent border-0 shadow-none"
                              >
                                <Icon path={mdiDelete} size={1} />
                              </button>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={addColumn}
                          className="my-5 btn shadow-none w-full rounded-md border-0 hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                        >
                          <Icon
                            path={mdiPlus}
                            size={0.6}
                            className="left-1 relative"
                          />
                          Add Column
                        </button>
                      </div>

                      <div className="flex justify-between">
                        <div
                          onClick={handleDiscardEditBoard}
                          className="btn w-[48%] rounded-md border-0 bg-gray-400 hover:bg-[#b2b5bc] text-[#fff]"
                        >
                          Discard Changes
                        </div>
                        <div
                          onClick={handleSaveEditBoard}
                          className="btn w-[48%] rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff]"
                        >
                          Save Changes
                        </div>
                      </div>
                    </div>

                    <form method="dialog" className="modal-backdrop">
                      <button />
                    </form>
                  </dialog>
                </div>
              </div>
            </div>
          )}
          {/* DISPLAY COLUMNS AND TASKS */}
          <div className="flex py-4 relative">
            {filteredColumns.map((column, colIdx) => {
              const color = vibrantColors[colIdx % vibrantColors.length];
              return (
                <div
                  key={column.id}
                  className="w-[280px] ml-4 h-fit bg-transparent rounded-lg"
                >
                  {/* Column header */}
                  <div className="py-2 font-bold text-xs flex items-center text-[#8b97aa] tracking-widest">
                    <span
                      className="w-[16px] h-[16px] rounded-full mr-2 flex-shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    {column.title} ({column.tasks.length})
                  </div>

                  {/* NO TASK TO SHOW BIGGER SCREEN*/}
                  {selectedBoard.tasks.length === 0 &&
                    selectedBoard.status.length > 0 && (
                      <div
                        className={`absolute inset-0 hidden lg:flex items-center justify-center 
                      ${isOpen ? "w-[80vw]" : "w-[100vw]"}`}
                      >
                        <div className="mx-auto inset-0 flex justify-center bg-white dark:bg-[#2b2c36] w-[730px] h-fit rounded-lg my-auto ">
                          <div className="p-4 w-[50%] flex flex-col justify-between">
                            <div>
                              <div className="flex items-center">
                                <img
                                  src="logo-mobile.svg"
                                  className="h-5 bottom-[2px] relative w-4 mr-1"
                                  alt=""
                                />
                                <h3 className="text-2xl font-bold text-gray-800 mb-2 dark:text-white">
                                  No Task to display!!!
                                </h3>
                              </div>
                              <p className="text-gray-600 text-md my-5 dark:text-gray-200">
                                Tasks are the individual pieces of work you need
                                to complete—think of them as your “
                                <span className="font-bold">to-dos.</span>” Each
                                task lives inside a{" "}
                                <span className="font-bold">column</span> (its
                                status), so you can see at a glance whether it’s
                                “To Do,” “In Progress,” or “Done.”
                              </p>
                              <p className="text-gray-900 dark:text-gray-100">
                                Click below and create your first task to begin
                                tracking your work through each stage!
                              </p>
                            </div>
                            <div>
                              <div
                                onClick={handleAddNewTask}
                                className="cursor-pointer btn border-0 flex justify-center items-center py-2 px-3 rounded-lg bg-[#6460c7] hover:bg-[#7d7acf] text-white mt-5 shadow-none"
                              >
                                <Icon path={mdiPlusThick} size={0.8} />
                                <div className="text-lg">Add New task</div>
                              </div>
                            </div>
                          </div>
                          {/* Right: Content */}
                          <div className="flex-1 bg-[url('bg.png')] bg-contain rounded-r-xl"></div>
                        </div>
                      </div>
                    )}

                  {/* NO TASK TO SHOW SMALLER SCREEN*/}
                  {selectedBoard.tasks.length === 0 &&
                    selectedBoard.status.length > 0 && (
                      <div
                        className={`absolute inset-0 flex lg:hidden items-center justify-center 
                        ${isOpen ? "md:w-[73vw] w-[100vw]" : "w-[100vw]"}
                      `}
                      >
                        <div
                          className="inset-0 flex justify-center bg-white dark:bg-[#2b2c36] 
                      w-[400px] h-fit rounded-lg my-auto "
                        >
                          <div className="p-4  flex flex-col justify-between">
                            <div>
                              <div className="flex items-center">
                                <img
                                  src="logo-mobile.svg"
                                  className="h-5 bottom-[2px] relative w-4 mr-1"
                                  alt=""
                                />
                                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                                  No Task to display!!!
                                </h3>
                              </div>
                              <p className="text-gray-600 text-md my-5 dark:text-gray-200">
                                Tasks are the individual pieces of work you need
                                to complete—think of them as your “
                                <span className="font-bold">to-dos.</span>” Each
                                task lives inside a{" "}
                                <span className="font-bold">column</span> (its
                                status), so you can see at a glance whether it’s
                                “To Do,” “In Progress,” or “Done.”
                              </p>
                              <p className="text-gray-900 dark:text-gray-100">
                                Click below and create your first task to begin
                                tracking your work through each stage!
                              </p>
                            </div>
                            <div>
                              <div
                                onClick={handleAddNewTask}
                                className="cursor-pointer btn border-0 flex justify-center items-center py-2 px-3 rounded-lg bg-[#6460c7] hover:bg-[#7d7acf] text-white mt-5 shadow-none"
                              >
                                <Icon path={mdiPlusThick} size={0.8} />
                                <div className="text-lg">Add New task</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Tasks */}
                  <div className="py-4 space-y-5">
                    {column.tasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        onToggleSubtask={handleToggleSubtask}
                        selectedBoard={selectedBoard}
                        task={task}
                        onStatusChange={onStatusChange}
                        handleDeleteTask={handleDeleteTask}
                        onSaveTask={onSaveTask}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
