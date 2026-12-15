export function PracticeTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[600px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-emerald-50 border-b-2 border-emerald-300">
            <th className="p-3 font-semibold text-emerald-900">Практика</th>
            <th className="p-3 font-semibold text-emerald-900">Час</th>
            <th className="p-3 font-semibold text-emerald-900">Наукове підґрунтя</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Холодна вода + подяка</td>
            <td className="p-3">2 хв вранці</td>
            <td className="p-3 text-gray-700">Симпатична активація + позитивна психологія</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Дихання (довгий видих)</td>
            <td className="p-3">5 хв</td>
            <td className="p-3 text-gray-700">Парасимпатична активація, HRV</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Ходьба</td>
            <td className="p-3">30 хв</td>
            <td className="p-3 text-gray-700">Серцево-судинне здоров'я, настрій</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Медитація / тиша</td>
            <td className="p-3">10 хв</td>
            <td className="p-3 text-gray-700">Зниження стресу, когнітивні функції</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Режим сну</td>
            <td className="p-3">7–8 год</td>
            <td className="p-3 text-gray-700">Циркадні ритми, відновлення</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Вдячність + соціум</td>
            <td className="p-3">10 хв</td>
            <td className="p-3 text-gray-700">Психічне здоров'я, довголіття</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}