export function NumerologyTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[700px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50 border-b-2 border-gray-300">
            <th className="p-3 font-semibold text-gray-900">Аспект</th>
            <th className="p-3 font-semibold text-gray-900">Система Куші (Ло Шу)</th>
            <th className="p-3 font-semibold text-gray-900">Кабалістична гематрія</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Джерело</td>
            <td className="p-3">Китайська філософія (Іцзін)</td>
            <td className="p-3">Єврейська містика (Кабала)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Одиниця</td>
            <td className="p-3">Рік народження (цифри)</td>
            <td className="p-3">Літери єврейського алфавіту</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Мета</td>
            <td className="p-3">Класифікація характеру (9 типів)</td>
            <td className="p-3">Тлумачення текстів, пошук символічних зв'язків</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Число 9</td>
            <td className="p-3">Один із 9 архетипів (Вогонь)</td>
            <td className="p-3">Символ досконалості, істини, Бога</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Науковий статус</td>
            <td className="p-3">Не підтверджено (культурна модель)</td>
            <td className="p-3">Не підтверджено (релігійна/містична модель)</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}