export function DailyEnergyTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[700px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-emerald-50 border-b-2 border-emerald-300">
            <th className="p-3 font-semibold text-emerald-900">Час</th>
            <th className="p-3 font-semibold text-emerald-900">Рух енергії</th>
            <th className="p-3 font-semibold text-emerald-900">Що робити</th>
            <th className="p-3 font-semibold text-emerald-900">Чого уникати</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">5:00–10:00</td>
            <td className="p-3">Вгору (Дерево)</td>
            <td className="p-3 text-gray-700">Прокидання, розтяжка, планування дня, легкий сніданок, свіже повітря</td>
            <td className="p-3 text-gray-700">Важка їжа, кава натще, одразу екран</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">10:00–14:00</td>
            <td className="p-3">Розширення (Вогонь)</td>
            <td className="p-3 text-gray-700">Активні справи, зустрічі, комунікація, продажі, фізична робота</td>
            <td className="p-3 text-gray-700">Сидення без руху, ізоляція, важкі роздуми</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">14:00–19:00</td>
            <td className="p-3">Вниз (Земля)</td>
            <td className="p-3 text-gray-700">Робота за столом, планування, аналіз, рутинні завдання, стабільність</td>
            <td className="p-3 text-gray-700">Імпульсивні рішення, надмірна кава, багато цукру</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">19:00–24:00</td>
            <td className="p-3">Збирання (Метал)</td>
            <td className="p-3 text-gray-700">Повернення додому, сімейна вечеря, розмови, рефлексія, читання</td>
            <td className="p-3 text-gray-700">Складні розмови, робочі дзвінки, алкоголь, кава</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">24:00–5:00</td>
            <td className="p-3">Плавання (Вода)</td>
            <td className="p-3 text-gray-700">Сон, відновлення, тиша, темрява</td>
            <td className="p-3 text-gray-700">Екрани, стимулятори, робота, їжа</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}