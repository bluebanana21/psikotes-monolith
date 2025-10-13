// ENTIRE FILE IS UNECESSARY, MAKE SURE TO REFACTOR CODE

import type {
  Choice,
  Question,
  Section,
  Survey,
} from "../interfaces/survey.interface.ts";

export class FileService {
  static processUploadedFiles(files: {
    [fieldname: string]: Express.Multer.File[];
  }): Map<string, string> {
    const fileMap = new Map<string, string>();

    if (!files) {
      return fileMap;
    }

    Object.keys(files).forEach((fieldName) => {
      if (files[fieldName] && files[fieldName]?.length > 0) {
        const relativePath = files[fieldName][0]?.path.replace("public/", "");
        fileMap.set(fieldName, relativePath!);
      }
    });

    return fileMap;
  }

  static mapImagesToSurveyData(
    surveyData: Survey,
    fileMap: Map<string, string>,
  ): Survey {
    const updatedSurvey = JSON.parse(JSON.stringify(surveyData));

    updatedSurvey.sections.forEach((section: Section, sectionIndex: number) => {
      section.questions.forEach((question: Question, questionIndex: number) => {
        const questionImageKey = `question_${sectionIndex}_${questionIndex}_image`;
        if (fileMap.has(questionImageKey)) {
          question.image = fileMap.get(questionImageKey);
        }

        if (question.choices) {
          question.choices.forEach((choice: Choice, choiceIndex: number) => {
            const choiceImageKey = `question_${sectionIndex}_${questionIndex}_choice_${choiceIndex}_image`;
            if (fileMap.has(choiceImageKey)) {
              choice.image = fileMap.get(choiceImageKey);
            }
          });
        }
      });
    });

    return updatedSurvey;
  }
}
