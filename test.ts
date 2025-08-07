// #TestScript #NeuroplasticityController
// A simple script to test the functionality of the NeuroplasticityController
// using a basic pattern recognition task.

import { NeuroplasticityController } from './NeuroplasticityController';

// -------------------
// 1. Define the Dataset
// -------------------
// We'll use a small 8x8 grid for simplicity.
// Pattern A: A vertical bar
const patternA = [1, 0, 0, 0, 0, 0, 0, 1];
// Pattern B: A horizontal bar
const patternB = [1, 1, 1, 1, 1, 1, 1, 1];
// A corrupted version of Pattern A
const corruptedA = [1, 1, 0, 0, 0, 0, 0, 1];
// An array of labels for clarity
const patterns = [patternA, patternB, corruptedA];
const labels = ["Pattern A", "Pattern B", "Corrupted A"];

// -------------------
// 2. Setup the Training Loop
// -------------------
const runTraining = async () => {
    console.log("--- Starting Neuroplasticity Controller Training ---");
    
    // We'll use a small 8x8 grid for testing
    const controller = new NeuroplasticityController(8, 8);
    const trainingIterations = 50;

    for (let i = 0; i < trainingIterations; i++) {
        // Feed in a random pattern from our dataset
        const patternIndex = Math.floor(Math.random() * patterns.length);
        const input = patterns[patternIndex];
        
        // Process the input and update the weights
        const output = controller.spikeTransform(input);
        controller.updateWeights(input, output);
        
        // Log key metrics to observe the system's behavior
        if (i % 10 === 0) {
            console.log(`\nIteration ${i}:`);
            console.log(`-> Coherence Factor: ${controller.coherenceFactor().toFixed(4)}`);
            console.log(`-> Entanglement Score: ${controller.entanglementScore().toFixed(4)}`);
        }
    }
    
    console.log("\n--- Training Complete ---");

    // -------------------
    // 3. Verify Pattern Recognition
    // -------------------
    console.log("\n--- Verification ---");
    
    // Process each pattern and check the output
    for (let i = 0; i < patterns.length; i++) {
        const input = patterns[i];
        const output = controller.spikeTransform(input);
        const recognizedPattern = output.join('');
        console.log(`Input: ${labels[i]} -> Output Spike Pattern: ${recognizedPattern}`);
    }
};

runTraining();
