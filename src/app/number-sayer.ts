import {PowersOfOneThousand} from './enums/powers-of-one-thousand.enum';
import {SingleDigits} from './enums/single-digits.enum';
import {Tens} from './enums/tens.enum';
import {Teens} from './enums/teens.enum';

export class NumberSayer {
    /**
     * A counter needed to hold the index of the current digit in a triple
     */
    private tripleCounter: number;

    /**
     * Pads a number string to be 3 chars long
     * @param num
     * @returns {any}
     */
    private static padTriple(num: string) {
        const zero = '0';

        while (num.length < 3) {
            num = zero + num;
        }

        return num;
    }

    /**
     * Takes in a number string and slices it up into triples and adds those triples to an array
     * @param number
     * @returns {Array}
     */
    private static groupToArray(number: number) {
        const arr = [];
        let numberStr = number.toString(10);

        while (numberStr.length) {
            arr.unshift(numberStr.length >= 3 ? numberStr.slice(numberStr.length - 3) : NumberSayer.padTriple(numberStr));
            numberStr = numberStr.slice(0, -3);
        }

        return arr;
    }

    /**
     * Converts a numerical digit to the English string for that digit
     * @param digit
     * @returns {any}
     */
    private static getDigit(digit: number) {
        return SingleDigits[digit];
    }

    /**
     * Converts a numerical digit to the English string for that power of ten
     * @param digit
     * @returns {any}
     */
    private static getTen(digit: number) {
        return Tens[digit - 2];
    }

    /**
     * Converts an index to the corresponding power of one thousand
     * @param index
     * @returns {any}
     */
    private static getPowerOfOneThousand(index: number) {
        return PowersOfOneThousand[index];
    }

    /**
     * Returns the correct string for a power of one hundred
     * @param digit
     * @returns {string}
     */
    private static addPowerOfOneHundred(digit: number) {
        return NumberSayer.getDigit(digit) + ' Hundred';
    }

    /**
     * Adds the power of one thousand for the corresponding triple position (if applicable)
     * @param index
     * @param numberArray
     * @param english
     */
    private static addPowerOfOneThousand(index: number, numberArray: string[], english: string[]) {
        const ten = NumberSayer.getPowerOfOneThousand(numberArray.length - (index + 1));

        if (ten) {
            english.push(ten);
        }
    }

    /**
     * Converts the array of triples to english
     * @param numberArray
     * @returns {string}
     */
    private convertArrayToEnglish(numberArray: string[]) {
        const english = [];

        // For each triple: convert it to english, if it requires a string to express, push it and add the power of
        // one thousand (if applicable)
        for (let i = 0; i < numberArray.length; i++) {
            const triple = this.convertTripleToEnglish(numberArray[i]);

            if (triple) {
                english.push(triple);
                NumberSayer.addPowerOfOneThousand(i, numberArray, english);
            }
        }

        return english.join(' ');
    }

    /**
     * Converts a single triple to an english string
     * @param triple
     * @returns {string}
     */
    private convertTripleToEnglish(triple: string) {
        const english = [];

        // For the length of the triple get a string for each digit
        for (this.tripleCounter = 0; this.tripleCounter < 3; this.tripleCounter++) {
            const digit = parseInt(triple[this.tripleCounter], 10);

            // If the triple is all zeroes, don't push anything.
            // There is no data to display outside the power of 1000
            if (digit) {
                english.push(this.stringForPosition(digit, triple));
            }
        }

        // Return the full triple string or null if not needed
        return english.length ? english.join(' ') : null;
    }

    /**
     * Returns the correct string for a power of ten
     * @param digit
     * @param triple
     * @returns {any}
     */
    private addPowerOfTen(digit: number, triple: string) {
        // If the digit is a 1, it is some sort of 'teen', otherwise it is a standard power of ten
        return digit === 1 ? this.getTeen(triple) : NumberSayer.getTen(digit);
    }

    /**
     * If the digit is for some sort of teen, we need to increase the counter to skip the single digit, because that
     * is accounted for by the teen
     * @param triple
     * @returns {any}
     */
    private getTeen(triple: string) {
        return Teens[triple[++this.tripleCounter]];
    }

    /**
     * Returns the string needed for the appropriate digit and position in a triple
     * @param digit
     * @param triple
     * @returns {string}
     */
    private stringForPosition(digit: number, triple: string) {
        let english = '';

        switch (this.tripleCounter) {
            case 0:
                english = NumberSayer.addPowerOfOneHundred(digit);
            break;
            case 1:
                english = this.addPowerOfTen(digit, triple);
            break;
            default:
                english = NumberSayer.getDigit(digit);
            break;
        }

        return english;
    }

    /**
     * Top level function that converts the input to an array, then returns the input in English
     * @param {number} input
     * @returns {string}
     */
    public sayIt(input: number) {
        const numberArray = NumberSayer.groupToArray(input);

        return this.convertArrayToEnglish(numberArray);
    }
}
