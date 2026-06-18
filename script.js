const scenes = [

`hi.

bunny here.

wanted to ask you something.`,

`don't worry.

nothing bad happened.

i just have a question.`,

`you know my brother?

the glasses one.

yeah.

that idiot.`,

`good.

because something is wrong with him.`,

`for the last few days...

he's been acting weird.`,

`observations:

doesn't sleep.

checks phone.

checks phone again.

checks phone AGAIN.`,

`naturally...

i investigated.`,

`possible reasons:

ghost?

probably not.`,

`hmm...`,

`wait...`,

`WAIT...`,

`OHHHHHH.

i figured it out.`,

`REVEAL`,

`it was painfully obvious.

next time,
figure it out faster.

— bunny

(end of investigashun)`

];

let current = 0;

const text = document.getElementById("sceneText");

function showScene(index){

    if(index >= scenes.length) return;

    text.innerHTML = "";

    if(index === 12){

        text.innerHTML = `
        <div class="reveal">
            he misses you,<br>
            idiot.
            <div class="heart">❤️</div>
        </div>
        `;

        setTimeout(() => {
            current++;
            showScene(current);
        }, 4500);

        return;
    }

    const content = scenes[index];

    let i = 0;

    const typing = setInterval(() => {

        if(i < content.length){

            text.innerHTML += content.charAt(i);
            i++;

        }else{

            clearInterval(typing);

            let waitTime = 1800;

            if(index === 13){
                waitTime = 6000;
            }

            setTimeout(() => {

                current++;
                showScene(current);

            }, waitTime);

        }

    }, 25);

}

showScene(0);