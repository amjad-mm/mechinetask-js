let text = "amjad"

let vowels = "aeiou"

function char() {

    for(let i = 0; i < text.length; i++){

        if(vowels.includes(text[i])){
            console.log("there is vowels")
            return
        }

    }

    console.log("there is no vowels on there")
}

char()