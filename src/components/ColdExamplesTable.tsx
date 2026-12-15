export function ColdExamplesTable() {
  return (
    <div className="overflow-x-auto my-8">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-blue-50 border-b-2 border-blue-300">
            <th className="p-3 font-semibold text-blue-900 w-1/4">Скарга / Симптом (ТКМ)</th>
            <th className="p-3 font-semibold text-blue-900 w-1/4">Логіка ТКМ (Холод)</th>
            <th className="p-3 font-semibold text-blue-900">Сучасна фізіологія / Патологія</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          <tr>
            <td className="p-3 font-medium">1. Озноб, «гусяча шкіра»</td>
            <td className="p-3">Зовнішній холод атакує Захисну Ці (Wei Qi).</td>
            <td className="p-3 text-gray-700">Рефлекторне скорочення м'язів-підіймачів волосся (пілоерекція) та вазоконстрикція для збереження тепла.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">2. Біль у попереку, що посилюється на холоді</td>
            <td className="p-3">Холод застряг у меридіанах Нирок та Сечового міхура.</td>
            <td className="p-3 text-gray-700">М'язовий спазм (міофасціальний біль), зниження локального кровообігу в поперековому відділі.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">3. Синдром Рейно (білі/сині пальці)</td>
            <td className="p-3">Екстремальний застій Ці та Крові на периферії.</td>
            <td className="p-3 text-gray-700">Гіперреакція судин на холод: спазм артеріол, ішемія, ціаноз (синюшність).</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">4. Хронічна діарея, рідкий стілець</td>
            <td className="p-3">Дефіцит Ян Селезінки (немає «вогню» для перетравлення).</td>
            <td className="p-3 text-gray-700">Уповільнена моторика ШКТ, порушення всмоктування рідини, дисбактеріоз.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">5. Часте сечовипускання, прозора сеча</td>
            <td className="p-3">Дефіцит Ян Нирок (Нирки не утримують рідину).</td>
            <td className="p-3 text-gray-700">Зниження тонусу детрузора сечового міхура, гіпофункція ниркових канальців.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">6. Скутість суглобів вранці</td>
            <td className="p-3">Холод і Вологість блокують циркуляцію в суглобах.</td>
            <td className="p-3 text-gray-700">Запалення синовіальної рідини, накопичення фібрину, артралгія (часто при артритах).</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">7. Загострення астми на холоді</td>
            <td className="p-3">Холод атакує Легені, блокуючи Ці.</td>
            <td className="p-3 text-gray-700">Бронхоспазм, підвищена чутливість холодовых рецепторів дихальних шляхів.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">8. Сухість і тріщини на п'ятах</td>
            <td className="p-3">Холод у меридіані Нирок (порушення живлення).</td>
            <td className="p-3 text-gray-700">Порушення мікроциркуляції, кератинізація, відсутність зволоження (ксероз).</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">9. Спазми в литках вночі</td>
            <td className="p-3">Холод викликає скорочення сухожиль і судин.</td>
            <td className="p-3 text-gray-700">Електролітний дисбаланс (Mg/Ca) + зниження температури тіла під час сну.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">10. Менструальний біль (дисменорея)</td>
            <td className="p-3">«Холод у Матці» (застій крові).</td>
            <td className="p-3 text-gray-700">Ішемія міометрія через спазм судин, підвищення простагландинів.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">11. Головний біль у потилиці</td>
            <td className="p-3">Вітер-Холод атакує меридіан Сечового міхура.</td>
            <td className="p-3 text-gray-700">Напруга потиличних м'язів, компресія потиличного нерва.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">12. Холодні долоні та стопи</td>
            <td className="p-3">Застій Ці, що не доходить до кінцівок.</td>
            <td className="p-3 text-gray-700">Периферична нейропатія (при діабеті), гіпотиреоз, низький серцевий викид.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">13. Запор зі спазмами</td>
            <td className="p-3">Холод стискає кишечник.</td>
            <td className="p-3 text-gray-700">Спастичний колон (СРК), гіпертонус гладкої мускулатури кишечника.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">14. Блідість обличчя</td>
            <td className="p-3">Недостатність Крові та Холод.</td>
            <td className="p-3 text-gray-700">Анемія, вазоконстрикція шкірних судин.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">15. Частий нежить з прозорими виділеннями</td>
            <td className="p-3">Холод і Вітер у Легенях.</td>
            <td className="p-3 text-gray-700">Вазомоторний риніт, алергічна реакція на холодне повітря.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">16. Уповільнений пульс</td>
            <td className="p-3">Ознака внутрішнього Холоду.</td>
            <td className="p-3 text-gray-700">Брадикардія (може бути при гіпотиреозі або високому тонусі вагуса).</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">17. Депресія, апатія, сонливість</td>
            <td className="p-3">Холод пригнічує «Вогонь» (Ян).</td>
            <td className="p-3 text-gray-700">Сезонний афективний розлад (SAD), зниження серотоніну через нестачу світла.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">18. Набряки (особливо вранці)</td>
            <td className="p-3">Холод уповільнює рух рідин.</td>
            <td className="p-3 text-gray-700">Лімфостаз, затримка натрію та води, венозна недостатність.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">19. Артрит (загострення взимку)</td>
            <td className="p-3">Холод і Вологість блокують суглоби.</td>
            <td className="p-3 text-gray-700">Підвищення в'язкості синовіальної рідини, зниження рухливості.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">20. Синдром «холодного шлунка» (нудота)</td>
            <td className="p-3">Холод у Шлунку.</td>
            <td className="p-3 text-gray-700">Уповільнене спорожнення шлунка (гастропарез), гіпохлоргідрія.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">21. Біль у горлі без температури</td>
            <td className="p-3">Холод атакує горло.</td>
            <td className="p-3 text-gray-700">Вірусна інфекція на ранній стадії, спазм судин слизової.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">22. Хронічна втома</td>
            <td className="p-3">Дефіцит Ян (немає енергії).</td>
            <td className="p-3 text-gray-700">Мітохондріальна дисфункція, низький метаболізм.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">23. Свербіж шкіри на холоді</td>
            <td className="p-3">Холод сушить Кров.</td>
            <td className="p-3 text-gray-700">Холодова кропив'янка (алергія на холод), сухість шкіри (ксероз).</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">24. Зниження лібідо</td>
            <td className="p-3">Виснаження Ян Нирок.</td>
            <td className="p-3 text-gray-700">Гіпогонадизм, низький тестостерон, втома.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">25. Часте нічне сечовипускання</td>
            <td className="p-3">Ян Нирок не контролює рідину.</td>
            <td className="p-3 text-gray-700">Ніктурія, гіперплазія простати (у чоловіків), зниження тонусу м'язів таза.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">26. Спазм стравоходу (грудка в горлі)</td>
            <td className="p-3">Застій Ці через Холод.</td>
            <td className="p-3 text-gray-700">Ахалазія, спазм гладкої мускулатури, глобус-синдром.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">27. Слабкість і біль у колінах</td>
            <td className="p-3">Холод проник у кістки (Нирки).</td>
            <td className="p-3 text-gray-700">Остеоартрит, дегенерація хряща, втрата синовіальної рідини.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">28. Біль у животі, що полегшується від тепла</td>
            <td className="p-3">Холод у кишечнику.</td>
            <td className="p-3 text-gray-700">Спазм кишечника; тепло розслаблює гладкі м'язи (знімає спазм).</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">29. «Туман у голові» (Brain Fog)</td>
            <td className="p-3">Холод і Флегма блокують розум.</td>
            <td className="p-3 text-gray-700">Зниження мозкового кровообігу, нейрозапалення.</td>
          </tr>
          <tr>
            <td className="p-3 font-medium">30. Загострення псоріазу взимку</td>
            <td className="p-3">Зовнішній холод сушить шкіру, погіршуючи стан.</td>
            <td className="p-3 text-gray-700">Зимова нестача ультрафіолету (вітаміну D), сухість повітря, вазоконстрикція.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-4">
        * Таблиця демонструє, як давня концепція «Холоду» (Cold Evil) у ТКМ корелює з конкретними сучасними патофізіологічними механізмами (вазоконстрикція, спазм, ішемія, уповільнення метаболізму).
      </p>
    </div>
  )
}
