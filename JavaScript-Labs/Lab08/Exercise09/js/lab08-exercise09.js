/* Exercise 8.9 - Functions as objects
   Cac buoc da lam:
   1. taxRate(), calculateTax(), calculateTotal() la 3 ham rieng
   3. dua taxRate() vao ben trong calculateTax() (nested function)
   4. var tax = function taxRate() {...}   (ham la mot object)
   5. var tax = function () {...}          (ham an danh)
   6. truyen ham an danh lam tham so cho calculateTax() (phien ban hien tai) */

var isCanadian = true;

function calculateTax(amount, tax) {
    return amount * tax();
}

function calculateTotal(price, quantity) {
    var amount = price * quantity;
    return amount + calculateTax(amount, function () {
        if (isCanadian) {
            return 0.05;
        } else {
            return 0.0;
        }
    });
}
