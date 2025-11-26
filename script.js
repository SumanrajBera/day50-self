const rangeBox = document.querySelector(".rangeInp")
const thumb = document.querySelector(".slider-thumb")
const track = document.querySelector(".track")
const value = document.querySelector(".value")


let rangInput = {
    mousedown: false,
    min: Number(rangeBox.dataset.min),
    max: Number(rangeBox.dataset.max),
    init: function () {
        this.updateRange();

        thumb.addEventListener("pointerdown", this.handleThumbDown.bind(this))
        document.addEventListener("pointermove", this.mouseMove.bind(this))
        document.addEventListener("pointerup", this.mouseup.bind(this))
    },
    updateRange: function (left, width, val) {
        thumb.style.left = left ?? "50%";
        track.style.width = width ?? "50%";
        value.textContent = Math.round(val ?? ((this.max + this.min) / 2))
        rangeBox.dataset.value = Math.round(val ?? ((this.max + this.min) / 2))
    },
    handleThumbDown: function (e) {
        this.mousedown = true;
        document.body.style.userSelect = "none";
    },
    mouseMove: function (e) {
        if (!this.mousedown) return
        let box = rangeBox.getBoundingClientRect()

        let clientX = e.clientX ?? e.touches?.[0]?.clientX;
        let left = clientX - box.left
        if (left < 0) {
            this.updateRange("0px", "0px", this.min)
        }
        else if (left > box.width) {
            this.updateRange(box.width + "px", box.width + "px", this.max)
        }
        else {
            let percentage = (left / box.width) * 100;
            let total = this.max - this.min;
            let percentageValue = this.min + ((total * percentage) / 100)
            this.updateRange(left + "px", left + "px", percentageValue)
        }
    },
    mouseup: function (e) {
        this.mousedown = false;
        document.body.style.userSelect = "auto";
    }
}

rangInput.init()