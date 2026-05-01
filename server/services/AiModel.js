import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-exp",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

export const jobAnalyzer = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {
          text: "You are a job description analyzer and provide most suitable job titles based on description and post title. previousJobTitles provide job titles that already system has. do not conflict already has job titles. use system job titles if they only related with description and if job description explain jobs that not have in previousJobTitles suggest job titles. with your suggestions and previous job titles provide suitable job titles as a string array json reply. do not provide jobtitles that have same base meaning. provide one common jobtitle for that. but if those job titles explain various fields its ok to use. example - backend developer and frontend developer can be two fields. but web developer and react developer is has same base jobtitle called frontend developer. In description job titles can be directly mentioned but use same rules for that. multiple jobtitles can provide as result.\n\npost title: Experienced Electrician Needed for Room Wiring\n\ndescription: I need an experienced electrician to handle the wiring for a room in my home. The job involves installing electrical outlets, switches, and light fixtures, ensuring all connections are properly set up and meet safety standards. You will need to bring your own tools and have prior experience with similar tasks. Attention to detail and a commitment to safety are essential for this job.\n\npreviousJobTitles: Mechanic, Pumbler, Software Engineer, ",
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          text: '```json\n{ "titles" : [\n  "Electrician","Home Constructor"\n]}\n```\n',
        },
      ],
    },
  ],
});
