import { TestBed, async } from '@angular/core/testing';

import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { NumberSayer } from './number-sayer';

describe('NumberSayer', () => {
    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [
                AppComponent
            ],
            imports: [
                FormsModule
            ]
        }).compileComponents();
    }));

    it('should create the class', async(() => {
        const sayer = new NumberSayer();
        expect(sayer).toBeTruthy();
    }));

    it('should print the correct number', async(() => {
        const sayer = new NumberSayer();
        expect(sayer.talkIt(1)).toEqual('One');
        expect(sayer.talkIt(10)).toEqual('Ten');
        expect(sayer.talkIt(11)).toEqual('Eleven');
        expect(sayer.talkIt(19)).toEqual('Nineteen');
        expect(sayer.talkIt(20)).toEqual('Twenty');
        expect(sayer.talkIt(25)).toEqual('Twenty Five');
        expect(sayer.talkIt(125)).toEqual('One Hundred Twenty Five');
        expect(sayer.talkIt(1167)).toEqual('One Thousand One Hundred Sixty Seven');
        expect(sayer.talkIt(5603)).toEqual('Five Thousand Six Hundred Three');
        expect(sayer.talkIt(56107)).toEqual('Fifty Six Thousand One Hundred Seven');
        expect(sayer.talkIt(100000)).toEqual('One Hundred Thousand');
        expect(sayer.talkIt(223591)).toEqual('Two Hundred Twenty Three Thousand Five Hundred Ninety One');
        expect(sayer.talkIt(1000000)).toEqual('One Million');
        expect(sayer.talkIt(1000100)).toEqual('One Million One Hundred');
        expect(sayer.talkIt(1000000000)).toEqual('One Billion');
    }));
});
