let app= JSON.parse(localStorage.getItem('item'))||[]
function show() {
            let userinput = document.getElementById('input').value
            let displayarea = document.getElementById('display')
            if(userinput.trim()=== ''){
                alert('this should not be empty')
            }else{
                app.push(userinput)
                displayarea.innerHTML=''
        localStorage.setItem('item',JSON.stringify(app)) 
                // for( let i=0;i<app.length;i++){
                //     displayarea.innerHTML +=` <p> ${i+1}. ${app[i]} </p>`
                //     document.getElementById('input').value=''
            displayitems()
                // }
            }
            // let check=confirm('are you sure you wan trabaye')
            //  if(check){
            //     app.splice(i,1)
            //     displayitems()
            // }
            // else{
            //     displayitems()
            // }
        }


        function deletelast(){
            let userinput = document.getElementById('input').value
            let displayarea = document.getElementById('display')
              if(userinput=''){
                alert('there is nothing to delete')
            }else{
                app.pop()
                displayarea.innerHTML=''
                localStorage.setItem('item',JSON.stringify(app)) 
                // for( let i=0;i<app.length;i++){
                //     displayarea.innerHTML +=` <p> ${i+1}. ${app[i]} </p>`
                //     document.getElementById('input').value=''
                // }
                displayitems()
            }
            let check=confirm('are you sure you wan trabaye')
             if(check){
                app.splice(i,1)
                displayitems()
            }
            else{
                displayitems()
            }

        }

        function deleteall(){
             let userinput = document.getElementById('input').value
            let displayarea = document.getElementById('display')
              if(userinput=''){
                alert('there is nothing to delete')
            }else{
                // app.pop(userinput)
                app.splice(0,app.length)
                // app=[]

                // displayarea.innerHTML=''
                // for( let i=0;i<app.length;i++){
                //     displayarea.innerHTML +=` <p> ${i+1}. ${app[i]} </p>`
                //     document.getElementById('input').value=''
                // }
                displayitems()
            }
            let check=confirm('are you sure you wan trabaye')
             if(check){
                app.splice(i,1)
                displayitems()
            }
            else{
                displayitems()
            }
        }

        function displayitems(){
            //   let userinput = document.getElementById('input').value
            let displayarea = document.getElementById('display')
            displayarea.innerHTML=''
             for( let i=0;i<app.length;i++){
                 displayarea.innerHTML +=` <p> ${i+1}. ${app[i]} </p> 
                 <button onclick="removeitems(${i})" type="button" class="btn btn-primary">delete item</button`
                    document.getElementById('input').value=''
                }
        }

        function removeitems(i){
            let check=confirm('are you sure you wan trabaye')
            if(check){
                app.splice(i,1)
                displayitems()
        localStorage.setItem('item',JSON.stringify(app)) 

            }
            else{
                displayitems()
            }
        }