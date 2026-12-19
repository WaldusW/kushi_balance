export function ProductivityTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[750px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-indigo-50 border-b-2 border-indigo-300">
            <th className="p-3 font-semibold text-indigo-900">Рух енергії</th>
            <th className="p-3 font-semibold text-indigo-900">Час</th>
            <th className="p-3 font-semibold text-indigo-900">Тип завдань</th>
            <th className="p-3 font-semibold text-indigo-900">Рішення</th>
            <th className="p-3 font-semibold text-indigo-900">Ризик</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Вгору (Дерево)</td>
            <td className="p-3">Ранок</td>
            <td className="p-3 text-gray-700">Стратегія, нові ідеї, старт проєктів, навчання, творчість</td>
            <td className="p-3 text-gray-700">Довгострокові рішення, вибір напрямку</td>
            <td className="p-3 text-gray-700">Імпульсивний старт без плану</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Розширення (Вогонь)</td>
            <td className="p-3">Полудень</td>
            <td className="p-3 text-gray-700">Зустрічі, переговори, продажі, публічні виступи, нетворкінг</td>
            <td className="p-3 text-gray-700">Швидкі оперативні рішення, комунікація</td>
            <td className="p-3 text-gray-700">Емоційні рішення, конфлікти, переоцінка сил</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Вниз (Земля)</td>
            <td className="p-3">Після обіду</td>
            <td className="p-3 text-gray-700">Аналітика, планування, бюджет, документи, рутина, контроль</td>
            <td className="p-3 text-gray-700">Зважені рішення, перевірка деталей</td>
            <td className="p-3 text-gray-700">Застій, надмірна обережність, втрата темпу</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Збирання (Метал)</td>
            <td className="p-3">Вечір</td>
            <td className="p-3 text-gray-700">Підсумки, рефлексія, завершення справ, фінансовий облік</td>
            <td className="p-3 text-gray-700">Завершальні рішення, відсікання зайвого</td>
            <td className="p-3 text-gray-700">Жорсткість, відмова від нових ідей, ізоляція</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Плавання (Вода)</td>
            <td className="p-3">Ніч</td>
            <td className="p-3 text-gray-700">Відпочинок, сон, несвідома обробка інформації</td>
            <td className="p-3 text-gray-700">Рішення не ухвалювати — дати дозріти</td>
            <td className="p-3 text-gray-700">Робота вночі, безсоння, виснаження</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}