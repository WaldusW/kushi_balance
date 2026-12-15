export function EvidenceTable() {
  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50 border-b-2 border-gray-300">
            <th className="p-3 font-semibold text-gray-900">Твердження</th>
            <th className="p-3 font-semibold text-gray-900">Рівень доказовості</th>
            <th className="p-3 font-semibold text-gray-900">Джерело</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3">Інь-ян = парасимпатика/симпатика</td>
            <td className="p-3">Помірний</td>
            <td className="p-3 text-gray-500">Taiwan J Tradit Chin Med 2016</td>
          </tr>
          <tr>
            <td className="p-3">HRV = міра балансу</td>
            <td className="p-3">Помірний</td>
            <td className="p-3 text-gray-500">Kazakhstan 2025; Cochrane 2026</td>
          </tr>
          <tr>
            <td className="p-3">Безсоння = надлишок ян</td>
            <td className="p-3">Помірний</td>
            <td className="p-3 text-gray-500">Sleep Med Rev 2024</td>
          </tr>
          <tr>
            <td className="p-3">Інь-ян = поворот, ритм, зміна</td>
            <td className="p-3">Помірний</td>
            <td className="p-3 text-gray-500">Іцзін; фізіологія циркадного ритму</td>
          </tr>
          <tr>
            <td className="p-3">Нільс Бор використав інь-ян на гербі</td>
            <td className="p-3 text-green-700 font-semibold">Сильний (історичний факт)</td>
            <td className="p-3 text-gray-500">Niels Bohr Archive, 1947</td>
          </tr>
          <tr>
            <td className="p-3">Зображення заплутаних фотонів = містика</td>
            <td className="p-3 text-red-700 font-semibold">Не підтверджено</td>
            <td className="p-3 text-gray-500">Nature Photonics 2023 (форма задана штучно)</td>
          </tr>
          <tr>
            <td className="p-3">Свідомість продовжується після смерті</td>
            <td className="p-3 text-red-700 font-semibold">Не підтверджено</td>
            <td className="p-3 text-gray-500">Метафізичне твердження (Kushi)</td>
          </tr>
          <tr>
            <td className="p-3">Привиди — це свідомість у переході</td>
            <td className="p-3 text-orange-600 font-semibold">Слабкий</td>
            <td className="p-3 text-gray-500">Психологія горя; культурна антропологія</td>
          </tr>
          <tr>
            <td className="p-3">Ритуали не захищають — захищає баланс</td>
            <td className="p-3">Помірний</td>
            <td className="p-3 text-gray-500">Дослідження резилієнсу та копінгу</td>
          </tr>
          <tr>
            <td className="p-3">Макробіотична дієта лікує рак</td>
            <td className="p-3 text-red-700 font-semibold">Не підтверджено</td>
            <td className="p-3 text-gray-500">Merck Manual 2025</td>
          </tr>
          <tr>
            <td className="p-3">Інь-ян = комплексні числа</td>
            <td className="p-3 text-gray-500 font-semibold">Маргінальна теорія</td>
            <td className="p-3 text-gray-500">2010, не загальновизнане</td>
          </tr>
          <tr>
            <td className="p-3">Інь-ян = баланс 50/50</td>
            <td className="p-3 text-red-700 font-semibold">Не підтверджено</td>
            <td className="p-3 text-gray-500">Іцзін, Великий коментар</td>
          </tr>
          <tr>
            <td className="p-3">Інь-ян = добро проти зла</td>
            <td className="p-3 text-red-700 font-semibold">Не підтверджено</td>
            <td className="p-3 text-gray-500">Порівняльна філософія</td>
          </tr>
          <tr>
            <td className="p-3">Інь-ян = давня даоська доктрина</td>
            <td className="p-3 text-red-700 font-semibold">Не підтверджено</td>
            <td className="p-3 text-gray-500">Історія китайської філософії</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
