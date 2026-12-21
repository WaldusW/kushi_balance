export function MindfulnessComparisonTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[900px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-emerald-50 border-b-2 border-emerald-300">
            <th className="p-3 font-semibold text-emerald-900 w-1/5">Вимір</th>
            <th className="p-3 font-semibold text-emerald-900">Куші</th>
            <th className="p-3 font-semibold text-emerald-900">Західний бізнес</th>
            <th className="p-3 font-semibold text-emerald-900">Азійський бізнес (Японія/Корея/Китай)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Що таке уважність?</td>
            <td className="p-3 text-gray-700">Природний стан ясності, що виникає після очищення тіла та розуму</td>
            <td className="p-3 text-gray-700">Техніка усвідомлення теперішнього моменту без оцінки</td>
            <td className="p-3 text-gray-700">Практика, інтегрована в щоденну роботу та етику</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Основний метод</td>
            <td className="p-3 text-gray-700">Харчування, очищення простору, голодування, дихання</td>
            <td className="p-3 text-gray-700">MBSR, медитація, додатки (Headspace, Calm)</td>
            <td className="p-3 text-gray-700">Щоденна робота, дисципліна, «тілесне розуміння»</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Кінцева мета</td>
            <td className="p-3 text-gray-700">Повернення до джерела, «порожнеча», відпускання</td>
            <td className="p-3 text-gray-700">Зниження стресу, підвищення продуктивності, добробут</td>
            <td className="p-3 text-gray-700">Самовдосконалення, «відточення духу», колективна гармонія</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Етичний вимір</td>
            <td className="p-3 text-gray-700">Присутній (вдячність, відпускання)</td>
            <td className="p-3 text-gray-700">Часто відсутній (секуляризація)</td>
            <td className="p-3 text-gray-700">Присутній (дисципліна, самоконтроль, «робота як практика»)</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Ставлення до его</td>
            <td className="p-3 text-gray-700">Розчинити ілюзію его</td>
            <td className="p-3 text-gray-700">Іноді підсилює его («я медитую, щоб бути кращим»)</td>
            <td className="p-3 text-gray-700">Пом'якшити его через служіння колективу</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Критика</td>
            <td className="p-3 text-gray-700">Метафізичний, не науковий</td>
            <td className="p-3 text-gray-700">«Опіум для середнього класу», комерціалізація</td>
            <td className="p-3 text-gray-700">Може бути жорстким, патерналістським</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}