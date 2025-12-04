let passBox = document.getElementById('passward');
        let length = 16;
        const Integer = '1234567890';
        const UpperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
        const  LowerCase = 'abcdefghijklmnopqrstuvwxyz'
        const Symbols = '!@#$%^&*(){}[]~`/.,?><:"';
        const allChars = Integer + UpperCase + LowerCase + Symbols;
        
        
        function GeneratePass(){
            let passward = "";
            passward += Integer[Math.floor(Math.random() * Integer.length)];
            passward += UpperCase[Math.floor(Math.random() * UpperCase.length)];
            passward += LowerCase[Math.floor(Math.random() * LowerCase.length)];
            passward += Symbols[Math.floor(Math.random() * Symbols.length)];
            


            while(length > passward.length){
                passward += allChars[Math.floor(Math.random() * allChars.length)];
            }

            passBox.value = passward;

        }
        function copyText(){
            passBox.select();
            document.execCommand('copy');
        }
