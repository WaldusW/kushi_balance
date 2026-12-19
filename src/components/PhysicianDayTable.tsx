export function PhysicianDayTable() {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 my-8">
      <table className="min-w-[800px] w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-rose-50 border-b-2 border-rose-300">
            <th className="p-3 font-semibold text-rose-900">Час</th>
            <th className="p-3 font-semibold text-rose-900">Рух енергії</th>
            <th className="p-3 font-semibold text-rose-900">Клінічні задачі</th>
            <th className="p-3 font-semibold text-rose-900">Комунікація з пацієнтом</th>
            <th className="p-3 font-semibold text-rose-900">Порада лікарю</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">Ранок</td>
            <td className="p-3">Вгору (Дерево)</td>
            <td className="p-3 text-gray-700">Обхід, огляд нових пацієнтів, постановка цілей дня, складні диференційні діагнози</td>
            <td className="p-3 text-gray-700">Повідомлення плану лікування, мотиваційна бесіда, обговорення змін способу життя</td>
            <td className="p-3 text-gray-700">Найкращий час для «поганих новин» — пацієнт і лікар більш зібрані</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Полудень</td>
            <td className="p-3">Розширення (Вогонь)</td>
            <td className="p-3 text-gray-700">Прийом пацієнтів, процедури, консультації, командна робота, навчання студентів</td>
            <td className="p-3 text-gray-700">Активне слухання, підтримка, робота з тривогою, пояснення симптомів</td>
            <td className="p-3 text-gray-700">Енергія висока, але слідкуйте за емоційним вигоранням і переоцінкою сил</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Після обіду</td>
            <td className="p-3">Вниз (Земля)</td>
            <td className="p-3 text-gray-700">Документація, аналіз лабораторних даних, планування терапії, рутинні огляди</td>
            <td className="p-3 text-gray-700">Детальне обговорення результатів, роз'яснення схем лікування, повторні консультації</td>
            <td className="p-3 text-gray-700">Найкращий час для точних, виважених рішень і деталей</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Вечір</td>
            <td className="p-3">Збирання (Метал)</td>
            <td className="p-3 text-gray-700">Підсумки дня, завершення записів, передача зміни, рефлексія над складними випадками</td>
            <td className="p-3 text-gray-700">Короткі, структуровані розмови; підтримка родини пацієнта; завершення консультацій</td>
            <td className="p-3 text-gray-700">Не починайте складних розмов, якщо можна перенести на ранок</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">Ніч</td>
            <td className="p-3">Плавання (Вода)</td>
            <td className="p-3 text-gray-700">Чергування, невідкладна допомога (за потреби), відновлення</td>
            <td className="p-3 text-gray-700">Мінімальна комунікація, якщо це не критично; підтримка чергового персоналу</td>
            <td className="p-3 text-gray-700">Бережіть сон і відновлення — це частина професійної безпеки</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}