"use strict";
/**
 * Subject interface and a concrete subject, DecimalSubject
 */
// A concrete subject contains state and notifies observers when that state changes
class DecimalSubject {
    constructor() {
        this.observers = [];
        this.state = 0;
    }
    // Attaching and detaching observers to this subject
    attach(observer) {
        const exists = this.observers.includes(observer);
        if (!exists) {
            this.observers.push(observer);
            document.writeln("Subject: An observer has been attached<br />");
        }
        else {
            document.writeln("Subject: Observer is already attached<br />");
        }
    }
    detach(observer) {
        const NOT_FOUND = -1;
        let observerIndex = this.observers.indexOf(observer);
        if (observerIndex == NOT_FOUND) {
            document.writeln("Subject: The observer does not exist<br />");
        }
        else {
            this.observers.splice(observerIndex, 1);
            document.writeln("Subject: Observer has been detached<br />");
        }
    }
    // Notify observers of a change in state, so they can update themselves
    notify() {
        document.writeln("Subject: Notifying observers of a change in state, so they can update themselves<br />");
        for (const observer of this.observers) {
            observer.update(this);
        }
    }
    getState() {
        return this.state;
    }
    // Changes in state result in Observers being notified to update themselves
    setState(newState) {
        this.state = newState;
        document.writeln("Decimal value changed to " + this.state + "<br />");
        this.notify();
    }
}
// Concrete Observers react to updates sent by the Subject they are attached to
class BinObserver {
    update(subject) {
        let newState = subject.getState();
        document.writeln("Binary String: " + newState.toString(2) + "<br />");
    }
}
class OctObserver {
    update(subject) {
        let newState = subject.getState();
        document.writeln("Octal String: " + newState.toString(8) + "<br />");
    }
}
class HexObserver {
    update(subject) {
        let newState = subject.getState();
        document.writeln("Hex String: " + newState.toString(16) + "<br />");
    }
}
