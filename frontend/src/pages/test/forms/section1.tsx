import z from "zod";
import { useForm } from "react-hook-form"
import React, { useEffect, useState } from "react";
import { onboardingschema, type onBoardingSchema } from "./schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useParams } from "react-router-dom";
import { section } from "framer-motion/client";

function generateZodSchema(formItems: object) {
  const schema: Record<string, z.ZodType<any>> = {};

  formItems.forEach((item: any) => {
    let fieldSchema = z.string()

    item.validation.forEach((rule: any) => {
      switch (rule.type) {
        case 'min':
          fieldSchema = fieldSchema.min(rule.value, { message: rule.message })
          break;
        default:
          throw new Error("Unsupported validation type")
      }
    });

  });
}

const onBoardingSectionOneShcema = onboardingschema.pick({

});
interface sectionType {
  id: number;
  questions: any[]
}

type onboardingSectionOneSchema = z.infer<typeof onboardingschema>;

export default function Section1() {
  const [section, setSection] = useState<sectionType | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const { sectionId: sectionId } = useParams();

  const form = useForm<onboardingSectionOneSchema>({
    resolver: zodResolver(onBoardingSectionOneShcema),
    defaultValues: {
    },
  })

  const onSubmit = (data: onboardingSectionOneSchema) => {
    console.log(data)
  }
  const handleChoiceChange = (questionId: number, choiceId: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: choiceId
    }))
  }
  useEffect(() => {
    fetch(`http://localhost:3005/api/get-survey-section/${sectionId}`).then((res) => res.json()).then((data) => { setSection(data); }).catch(error => console.error(`Error fetching section: ${error}`));
  }, [])

  if (!section) return <div>section doesnt exist</div>

  return (
    <div key={section.id}>
      {section.questions.map((question) => {
        return (
          <div key={question.id} className="card-border bg-blue-100 rounded-md p-4 m-4">
            <h1>{question.noSoal}</h1>
            <img src={question.image} className="h-8 md:h-24 lg:h-40 object-cover border-1 rounded-md border-zinc-600" alt="Question" />
            <div className="grid grid-flow-row grid-cols-6 gap-1">
              {question.choices.map((choice: any) => {
                return (
                  <div key={choice.id}>
                    <input type="radio" id={`choice-${choice.id}`} value={choice.id} name={`question-${question.id}`} checked={selectedAnswers[question.id] === choice.id} onChange={() => handleChoiceChange(question.id, choice.id)} />
                    <label htmlFor={`choice-${choice.id}`}>
                      <p>{choice.answer_choice}</p>
                      <img src={choice.image} className="w-8 md:w-24 lg:w-40 object-cover border-1 rounded-md border-zinc-600 aspect-square" alt={`Choice 1}`} />

                    </label>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
