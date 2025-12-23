const rooms = [];
const SHGF = { north:50, east:150, south:180, west:230 };

function addRoom() {
  rooms.push({
    name: roomName.value,
    area:+area.value,
    height:+height.value,
    wallArea:+wallArea.value,
    wallU:1/+wallR.value,
    ceilU:1/+ceilR.value,
    windowArea:+windowArea.value,
    windowU:+windowU.value,
    shgc:+shgc.value,
    orientation:orientation.value
  });
  renderRooms();
}

function renderRooms() {
  roomList.innerHTML = "";
  rooms.forEach(r => {
    const li = document.createElement("li");
    li.textContent = r.name;
    roomList.appendChild(li);
  });
}

function calculate() {
  let tCool = +toutCool.value - +tinCool.value;
  let tHeat = +tinHeat.value - +toutHeat.value;
  let ach = +infiltration.value;

  let totalCool = 0, totalLatent = 0, totalHeat = 0;
  let text = "";

  rooms.forEach(r => {
    let volume = r.area * r.height;
    let cfm = volume * ach / 60;

    let cool = (r.wallU*r.wallArea + r.ceilU*r.area + r.windowU*r.windowArea)*tCool
      + r.windowArea*SHGF[r.orientation]*r.shgc
      + 1.1*cfm*tCool;

    let heat = (r.wallU*r.wallArea + r.ceilU*r.area + r.windowU*r.windowArea)*tHeat
      + 1.1*cfm*tHeat;

    let latent = 0.68*cfm*30;

    totalCool += cool;
    totalLatent += latent;
    totalHeat += heat;

    text += `${r.name}
Cooling Sensible: ${cool.toFixed(0)}
Cooling Latent: ${latent.toFixed(0)}
Heating: ${heat.toFixed(0)}
--------------------
`;
  });

  output.textContent = `
${text}
TOTALS
Cooling: ${(totalCool+totalLatent).toFixed(0)} BTU/hr
Heating: ${totalHeat.toFixed(0)} BTU/hr
AC Size: ${((totalCool+totalLatent)/12000).toFixed(2)} tons
`;
}
