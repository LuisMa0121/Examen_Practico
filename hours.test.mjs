import {test} from 'node:test'
import assert from 'node:assert/strict'
import {minutesUsed, usedPercent, isOverBudget} from './hours.js'
import {example, invalidExample, validate} from './server/domain.mjs'

test('El porcentaje de horas usadas cambia al registrar una sesión', () => {
  const sessions = [{minutes: 30}]
  assert.equal(usedPercent(minutesUsed(sessions), 10), 5)      // 30 min de 10 h = 5 %
  sessions.push({minutes: 90})
  assert.equal(usedPercent(minutesUsed(sessions), 10), 20)     // 120 min de 10 h = 20 %
})

test('Se detecta cuando un proyecto supera su presupuesto', () => {
  assert.equal(isOverBudget(600, 10), false)                   // 100 % exacto
  assert.equal(isOverBudget(660, 10), true)                    // 110 %
})

test('Una sesión debe pertenecer a un proyecto existente', () => {
  assert.equal(validate(example), undefined)
  assert.match(validate(invalidExample), /requiere un proyecto/)
})
