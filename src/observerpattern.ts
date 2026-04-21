/**
 * Subject interface and a concrete subject, DecimalSubject
 */

// The Subject interface declares a set of methods for managing subscribers.
interface Subject {
    // Attach an observer to this subject
    attach(observer: Observer): void;

    // Detach an observer from this subject
    detach(observer: Observer): void;

    // Notify all observers about an event, so they can update themselves
    notify(): void;
}

// A concrete subject contains state and notifies observers when that state changes
class DecimalSubject implements Subject {

    public constructor() {
    }
    private observers: Observer[] = [];

    // Attaching and detaching observers to this subject
    public attach(observer: Observer): void {
        const exists = this.observers.includes(observer);
        if (!exists) {
            this.observers.push(observer);
            document.writeln("Subject: An observer has been attached<br />");
        } else {
            document.writeln("Subject: Observer is already attached<br />");
        }
    }

    public detach(observer: Observer): void {
        const NOT_FOUND = -1;
        let observerIndex = this.observers.indexOf(observer);
        if (observerIndex == NOT_FOUND) {
            document.writeln("Subject: The observer does not exist<br />");
        } else {
            this.observers.splice(observerIndex, 1);
            document.writeln("Subject: Observer has been detached<br />");
        }
    }

    // Notify observers of a change in state, so they can update themselves
    public notify(): void {
        document.writeln("Subject: Notifying observers of a change in state, so they can update themselves<br />");
        for (const observer of this.observers) {
            observer.update(this);
        }
    }

    private state: number = 0;
    public getState(): number {
        return this.state;
    }

    // Changes in state result in Observers being notified to update themselves
    public setState(newState: number): void {
        this.state = newState;
        document.writeln("Decimal value changed to " + this.state + "<br />");
        this.notify();
    }

    // Additional Subject methods would appear below

}

/**
 * Observer interface and concrete observers - BinaryObserver, OctalObserver, and HexObserver
 */

interface Observer {
    update(subject: Subject): void;
}

// Concrete Observers react to updates sent by the Subject they are attached to
class BinObserver implements Observer {
    public update(subject: DecimalSubject): void {
        let newState: number = subject.getState();
        document.writeln("Binary String: " + newState.toString(2) + "<br />");
    }
}

class OctObserver implements Observer {
    public update(subject: DecimalSubject): void {
        let newState: number = subject.getState();
        document.writeln("Octal String: " + newState.toString(8) + "<br />");
    }
}

class HexObserver implements Observer {
    public update(subject: DecimalSubject): void {
        let newState: number = subject.getState();
        document.writeln("Hex String: " + newState.toString(16) + "<br />");
    }
}

