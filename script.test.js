/**
 * @jest-environment jsdom
 */

// Setup DOM before requiring the calculator script
document.body.innerHTML = '<input id="display" value="0" />';

require('./script');

describe('Calculator', () => {
  afterEach(() => {
    // Reset state between tests
    clearDisplay();
  });

  test('display management functions (append, delete, clear)', () => {
    // test append
    appendValue('1');
    expect(document.getElementById('display').value).toBe('1');

    appendValue('+');
    expect(document.getElementById('display').value).toBe('1+');

    // test deleteLast
    deleteLast();
    expect(document.getElementById('display').value).toBe('1');

    // test clearDisplay
    clearDisplay();
    expect(document.getElementById('display').value).toBe('0');

    // deleteLast on empty expression shows '0'
    deleteLast();
    expect(document.getElementById('display').value).toBe('0');
  });

  test('calculate handles valid expression, empty expression, division by zero, and invalid expression', () => {
    // valid expression
    appendValue('2');
    appendValue('+');
    appendValue('3');
    calculate();
    expect(document.getElementById('display').value).toBe('5');

    // empty expression (stays as '0')
    clearDisplay();
    calculate();
    expect(document.getElementById('display').value).toBe('0');

    // division by zero triggers Error
    appendValue('1');
    appendValue('/');
    appendValue('0');
    calculate();
    expect(document.getElementById('display').value).toBe('Error');

    // invalid syntax triggers Error
    clearDisplay();
    appendValue('2');
    appendValue('+');
    appendValue('+');
    calculate();
    expect(document.getElementById('display').value).toBe('Error');
  });

  test('keyboard integration triggers correct calculator functions', () => {
    // digit
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '5' }));
    expect(document.getElementById('display').value).toBe('5');

    // operator
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '+' }));
    expect(document.getElementById('display').value).toBe('5+');

    // Backspace
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace' }));
    expect(document.getElementById('display').value).toBe('5');

    // build expression and Enter to calculate
    appendValue('+');
    appendValue('5');
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(document.getElementById('display').value).toBe('10');

    // Escape clears
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(document.getElementById('display').value).toBe('0');

    // preventDefault would have been called on valid keys,
    // we trust the integration result as sufficient.
  });
});