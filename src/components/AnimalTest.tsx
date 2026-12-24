'use client'

import { useState } from 'react'

type Animal = 'snake' | 'lion' | 'wolf' | 'monkey' | 'cow' | 'chicken'

type Question = {
  text: string
  options: { label: string; animal: Animal }[]
}

const questions: Question[] = [
  {
    text: 'Коли хтось вас підводить, що ви робите першим?',
    options: [
      { label: 'Зберігаю образу на потім', animal: 'snake' },
      { label: 'Відчуваю гнів і хочу відповісти', animal: 'lion' },
      { label: 'Розповідаю друзям, щоб вони теж обурилися', animal: 'wolf' },
      { label: 'Починаю аналізувати, чому це сталося', animal: 'monkey' },
      { label: 'Кажу "завжди так" і йду далі', animal: 'cow' },
      { label: 'Перевіряю телефон ще раз і ще раз', animal: 'chicken' },
    ],
  },
  {
    text: 'Що вас найбільше мотивує в роботі?',
    options: [
      { label: 'Безпека та контроль', animal: 'snake' },
      { label: 'Перемога та визнання', animal: 'lion' },
      { label: 'Належність до команди', animal: 'wolf' },
      { label: 'Нові ідеї та стимули', animal: 'monkey' },
      { label: 'Стабільність і комфорт', animal: 'cow' },
      { label: 'Постійна зайнятість', animal: 'chicken' },
    ],
  },
  {
    text: 'Як ви реагуєте на конфлікт?',
    options: [
      { label: 'Тихо планую, як захиститися', animal: 'snake' },
      { label: 'Обличчя твердшає, щелепа стискається', animal: 'lion' },
      { label: 'Шукаю підтримку групи', animal: 'wolf' },
      { label: 'Стрибаю з думки на думку', animal: 'monkey' },
      { label: 'Уникаю, кажу "все добре"', animal: 'cow' },
      { label: 'Мене охоплює тривога', animal: 'chicken' },
    ],
  },
  {
    text: 'Що ви робите, коли вам страшно?',
    options: [
      { label: 'Ховаюся і спостерігаю', animal: 'snake' },
      { label: 'Атакую першим', animal: 'lion' },
      { label: 'Шукаю союзників', animal: 'wolf' },
      { label: 'Відволікаюся на нові ідеї', animal: 'monkey' },
      { label: 'Завмираю і терплю', animal: 'cow' },
      { label: 'Метушаюся і не можу зупинитися', animal: 'chicken' },
    ],
  },
  {
    text: 'Як ви ставитеся до самотності?',
    options: [
      { label: 'Люблю працювати наодинці', animal: 'snake' },
      { label: 'Мені потрібна аудиторія', animal: 'lion' },
      { label: 'Самотність мене лякає', animal: 'wolf' },
      { label: 'Мені ніколи не нудно з собою', animal: 'monkey' },
      { label: 'Я звик до неї', animal: 'cow' },
      { label: 'Мені треба постійно щось робити', animal: 'chicken' },
    ],
  },
  {
    text: 'Що ви робите, коли отримуєте нову ідею?',
    options: [
      { label: 'Оцінюю, чи це безпечно', animal: 'snake' },
      { label: 'Хочу одразу реалізувати', animal: 'lion' },
      { label: 'Ділюся з командою', animal: 'wolf' },
      { label: 'Стрибаю до наступної ідеї', animal: 'monkey' },
      { label: 'Відкладаю на потім', animal: 'cow' },
      { label: 'Мене переповнює тривога', animal: 'chicken' },
    ],
  },
  {
    text: 'Як ви реагуєте на критику?',
    options: [
      { label: 'Запам’ятовую і планую помсту', animal: 'snake' },
      { label: 'Захищаюся агресивно', animal: 'lion' },
      { label: 'Шукаю підтримки інших', animal: 'wolf' },
      { label: 'Аналізую і роблю висновки', animal: 'monkey' },
      { label: 'Ігнорую', animal: 'cow' },
      { label: 'Хвилююся годинами', animal: 'chicken' },
    ],
  },
  {
    text: 'Що для вас найважливіше в стосунках?',
    options: [
      { label: 'Контроль і безпека', animal: 'snake' },
      { label: 'Пристрасть і боротьба', animal: 'lion' },
      { label: 'Вірність групі', animal: 'wolf' },
      { label: 'Цікавість і новизна', animal: 'monkey' },
      { label: 'Стабільність і спокій', animal: 'cow' },
      { label: 'Постійна увага', animal: 'chicken' },
    ],
  },
  {
    text: 'Як ви приймаєте рішення?',
    options: [
      { label: 'Тихо зважую всі ризики', animal: 'snake' },
      { label: 'Швидко і рішуче', animal: 'lion' },
      { label: 'Раджуся з групою', animal: 'wolf' },
      { label: 'Стрибаю між варіантами', animal: 'monkey' },
      { label: 'Відкладаю якнайдовше', animal: 'cow' },
      { label: 'Метушаюся і перевіряю все', animal: 'chicken' },
    ],
  },
  {
    text: 'Що ви відчуваєте, коли все йде за планом?',
    options: [
      { label: 'Підозру', animal: 'snake' },
      { label: 'Потребу перевірити, чи я лідер', animal: 'lion' },
      { label: 'Бажання поділитися з групою', animal: 'wolf' },
      { label: 'Нудьгу', animal: 'monkey' },
      { label: 'Спокій', animal: 'cow' },
      { label: 'Тривогу, що щось пропустив', animal: 'chicken' },
    ],
  },
  {
    text: 'Як ви ставитеся до змін?',
    options: [
      { label: 'Обережно', animal: 'snake' },
      { label: 'З азартом', animal: 'lion' },
      { label: 'Якщо група підтримує', animal: 'wolf' },
      { label: 'З цікавістю', animal: 'monkey' },
      { label: 'Не люблю', animal: 'cow' },
      { label: 'Лякаюся', animal: 'chicken' },
    ],
  },
  {
    text: 'Що ви робите, коли вам нудно?',
    options: [
      { label: 'Шукаю, що можна контролювати', animal: 'snake' },
      { label: 'Шукаю виклик', animal: 'lion' },
      { label: 'Збираю групу', animal: 'wolf' },
      { label: 'Стрибаю в нові ідеї', animal: 'monkey' },
      { label: 'Терплю', animal: 'cow' },
      { label: 'Метушаюся', animal: 'chicken' },
    ],
  },
]

const animalLabels: Record<Animal, string> = {
  snake: 'Змія (тихий розрахунок)',
  lion: 'Лев (гаряча реакція)',
  wolf: 'Вовк (групова жорстокість)',
  monkey: 'Мавпа (стрибання по ідеях)',
  cow: 'Корова (життя в загоні)',
  chicken: 'Курка (постійна зайнятість)',
}

const animalDescriptions: Record<Animal, string> = {
  snake: 'Ви схильні до тихого розрахунку, обережності та прихованого контролю. Ви рідко показуєте емоції, але добре бачите слабкості інших. Ваша сила — стратегія. Ваш виклик — довіра.',
  lion: 'Ви реагуєте швидко й гаряче. Ваша сила — рішучість і здатність захищати своє. Ваш виклик — навчитися зупинятися, коли щелепа стискається, і чекати, поки обличчя знову стане вашим.',
  wolf: 'Ви сильні в групі, але можете втрачати себе в натовпі. Ваша сила — вірність і колективна дія. Ваш виклик — помітити, коли ви стаєте жорстокішим у групі, ніж наодинці.',
  monkey: 'Ви швидко перемикаєтеся між ідеями, цікавитеся багатьма речами, але можете забувати про землю. Ваша сила — гнучкість і креативність. Ваш виклик — завершувати те, що почали.',
  cow: 'Ви стабільні, спокійні, любите комфорт. Ваша сила — надійність і терпіння. Ваш виклик — помітити, коли ворота загону відчинені, а ви навіть не намагаєтеся вийти.',
  chicken: 'Ви постійно зайняті, тривожні, шукаєте дрібні справи, щоб не зупинятися. Ваша сила — енергійність і уважність. Ваш виклик — навчитися зупинятися і дивитися вгору.',
}

export function AnimalTest() {
  const [answers, setAnswers] = useState<(Animal | null)[]>(Array(questions.length).fill(null))
  const [submitted, setSubmitted] = useState(false)

  const handleAnswer = (questionIndex: number, animal: Animal) => {
    const updated = [...answers]
    updated[questionIndex] = animal
    setAnswers(updated)
  }

  const allAnswered = answers.every((a) => a !== null)

  const getResult = (): Animal | null => {
    if (!allAnswered) return null
    const counts: Record<Animal, number> = {
      snake: 0, lion: 0, wolf: 0, monkey: 0, cow: 0, chicken: 0,
    }
    answers.forEach((a) => { if (a) counts[a]++ })
    return (Object.keys(counts) as Animal[]).reduce((max, a) => counts[a] > counts[max] ? a : max)
  }

  const result = submitted ? getResult() : null

  return (
    <div className="my-8">
      {!submitted ? (
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-4 bg-white">
              <p className="font-semibold text-gray-900 mb-3">{i + 1}. {q.text}</p>
              <div className="space-y-2">
                {q.options.map((opt) => (
                  <label key={opt.label} className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name={`q-${i}`}
                      checked={answers[i] === opt.animal}
                      onChange={() => handleAnswer(i, opt.animal)}
                      className="mt-1"
                    />
                    <span className="text-gray-700">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            disabled={!allAnswered}
            className="px-6 py-3 rounded-full bg-[#7a8c6d] text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#687a5b] transition-colors"
          >
            Показати результат
          </button>
        </div>
      ) : (
        <div className="border border-[#7a8c6d] rounded-xl p-6 bg-[#f4f1ea]">
          <p className="text-sm uppercase tracking-widest text-[#5b6b4f] font-semibold mb-2">
            Ваш результат
          </p>
          <h3 className="text-2xl font-bold font-serif text-[#3a3a35] mb-3">
            {result ? animalLabels[result] : ''}
          </h3>
          <p className="text-gray-700 mb-4">
            {result ? animalDescriptions[result] : ''}
          </p>
          <p className="text-sm text-gray-600 mb-6">
            Пам’ятайте: це метафора, а не діагноз. Ви можете мати кілька «тварин» одночасно.
          </p>
          <button
            type="button"
            onClick={() => { setAnswers(Array(questions.length).fill(null)); setSubmitted(false) }}
            className="px-5 py-2 rounded-full border border-[#7a8c6d] text-[#5b6b4f] font-medium hover:bg-white transition-colors"
          >
            Пройти ще раз
          </button>
        </div>
      )}
    </div>
  )
}