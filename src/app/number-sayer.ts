import {PowersOfTen} from './enums/powers-of-ten.enum';
import {SingleDigits} from './enums/single-digits.enum';
import {Tens} from './enums/tens.enum';
import {Teens} from './enums/teens.enum';

export class NumberSayer {
    tripleCounter: number;

    talkIt(input: number) {
        const english = [];
        const inputString = input.toString(10);
        const numberArray = this.groupToArray(inputString);

        for (let i = 0; i < numberArray.length; i++) {
            const triple = this.convertTripleToString(numberArray[i]);

            if (triple) {
                english.push(triple);
            }

            if (parseInt(numberArray[i], 10)) {
                const ten = this.getPowerOfTen(numberArray.length - (i + 1));

                if (ten) {
                    english.push(ten);
                }
            }
        }

        return english.join(' ');
    }

    groupToArray(number) {
        const arr = [];

        while (number) {
            arr.unshift(number.length >= 3 ? number.slice(number.length - 3) : number);
            number = number.slice(0, -3);
        }

        return arr;
    }

    getDigit(digit) {
        return SingleDigits[digit];
    }

    getTen(digit) {
        return Tens[digit - 2];
    }

    getPowerOfTen(digit) {
        return PowersOfTen[digit];
    }

    convertTripleToString(triple) {
        const english = [];

        if (triple.length > 3) {
            console.error('The triple passed is longer than 3 chars');

            return 'Error';
        } else if (triple.length !== 3) {
            triple = this.padTriple(triple);
        }

        for (this.tripleCounter = 0; this.tripleCounter < 3; this.tripleCounter++) {
            const digit = triple[this.tripleCounter];

            if (parseInt(digit, 10)) {
                english.push(this.stringForPosition(digit, triple));
            }
        }

        return english.length ? english.join(' ') : null;
    }

    padTriple(trip) {
        const zero = '0';

        while (trip.length !== 3) {
            trip = zero + trip;
        }

        return trip;
    }

    stringForPosition(digit, triple) {
        let english = '';
        switch (this.tripleCounter) {
            case 0:
                english = this.getDigit(digit);
                english += ' Hundred';
            break;
            case 1:
                if (digit === '1') {
                    english = Teens[triple[this.tripleCounter + 1]];
                    this.tripleCounter++;
                } else {
                    english = this.getTen(digit);
                }
            break;
            default:
                english = this.getDigit(digit);
            break;
        }

        return english;
    }
}
