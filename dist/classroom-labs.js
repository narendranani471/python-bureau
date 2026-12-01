/* Small experiments accompanying three introductory lessons. */
(() => {
  const labs = {
    'py-002': {
      title:'How many boxes will 23 items fill?', label:'Items per box', min:2, max:10, start:5,
      render(size) {
        const full=Math.floor(23/size), left=23%size;
        const boxes=Array.from({length:Math.ceil(23/size)},(_,b) => {
          const count=Math.min(size,23-b*size);
          return '<div class="lab-box" aria-hidden="true">' + Array.from({length:size},(_,i) =>
            '<i class="'+(i<count?'filled':'empty')+'"></i>').join('')+'</div>';
        }).join('');
        return '<div class="lab-boxes">'+boxes+'</div><p><code>23 // '+size+' = '+full+'</code> full boxes. ' +
          '<code>23 % '+size+' = '+left+'</code> items left over. The check is '+full+' × '+size+' + '+left+' = 23.</p>';
      }
    },
    'da-001': {
      title:'Sort a table before selecting names', label:'Sort direction', choices:['Ascending','Descending'], start:0,
      render(direction) {
        const rows=[[3,'Maya'],[1,'Ari'],[2,'Noor']];
        const sorted=[...rows].sort((a,b)=>direction?b[0]-a[0]:a[0]-b[0]);
        return '<table><caption>Witnesses in storage order</caption><thead><tr><th>ID</th><th>Name</th></tr></thead><tbody>'+
          rows.map(([id,name])=>'<tr><td>'+id+'</td><td>'+name+'</td></tr>').join('')+'</tbody></table>'+
          '<p><code>SELECT name FROM witnesses ORDER BY id '+(direction?'DESC':'ASC')+'</code></p><p>Read the IDs in order ('+
          sorted.map(r=>r[0]).join(', ')+'), then keep just the names: <strong>'+sorted.map(r=>r[1]).join(', ')+'</strong>.</p>';
      }
    },
    'ml-001': {
      title:'Keep the mean still while the spread changes', label:'Distance from the middle score', min:0,max:6,start:2,
      render(gap) {
        return '<div class="lab-scores">'+[10-gap,10,10+gap].map(n=>'<span>'+n+'</span>').join('')+'</div>'+
          '<p>The three scores balance at 10. Their distances from 10 are '+gap+', 0 and '+gap+
          '. Square each distance and add: '+gap*gap+' + 0 + '+gap*gap+' = '+2*gap*gap+'.</p><p>Divide by 3 − 1 to get a sample variance of <strong>'+
          gap*gap+'</strong>. The estimated standard error of the mean is √('+gap*gap+' / 3) ≈ '+(gap/Math.sqrt(3)).toFixed(2)+'.</p>';
      }
    }
  };
  window.ClassroomLabs = {
    mount(id, host) {
      const lab=labs[id];
      if (!lab || !host) return;
      const control=lab.choices ?
        '<select id="board-input">'+lab.choices.map((c,i)=>'<option value="'+i+'">'+c+'</option>').join('')+'</select>' :
        '<input type="range" id="board-input" min="'+lab.min+'" max="'+lab.max+'" value="'+lab.start+'"><output for="board-input" id="board-value"></output>';
      host.innerHTML='<section class="classroom-experiment"><h2>'+lab.title+'</h2><label for="board-input">'+lab.label+'</label><div class="board-control">'+
        control+'</div><div id="board-result" aria-live="polite"></div></section>';
      const input=host.querySelector('#board-input'), result=host.querySelector('#board-result'), value=host.querySelector('output');
      function draw() {
        if(value) value.textContent=input.value;
        result.innerHTML=lab.render(Number(input.value));
      }
      input.addEventListener(lab.choices?'change':'input',draw); draw();
    }
  };
})();
